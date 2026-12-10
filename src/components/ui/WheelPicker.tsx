import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from 'react'

const ITEM_H = 40 // px, une valeur par ligne
const VISIBLE = 5 // valeurs visibles
const PAD = ((VISIBLE - 1) / 2) * ITEM_H // marge haute/basse pour pouvoir centrer la 1re/dernière valeur

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

interface WheelPickerProps {
  min: number
  max: number
  step?: number
  value: number
  onChange: (value: number) => void
  /** Unité affichée sous la roue (« kg ») */
  unit: string
  /** Libellé visible et accessible (« Poids ») */
  label: string
  /** Texte lu par les lecteurs d'écran (« 74 kilogrammes ») */
  valueText?: (value: number) => string
}

/**
 * Sélecteur à roue : défilement vertical natif (scroll-snap), valeur centrale lue en fin de défilement.
 * Pendant le défilement, seuls un entier et un attribut de la ligne centrale sont mis à jour.
 */
export function WheelPicker({
  min,
  max,
  step = 1,
  value,
  onChange,
  unit,
  label,
  valueText,
}: WheelPickerProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const labelId = useId()
  const count = Math.floor((max - min) / step) + 1
  const values = useMemo(
    () => Array.from({ length: count }, (_, i) => min + i * step),
    [count, min, step],
  )
  const clampIndex = useCallback(
    (i: number) => Math.min(count - 1, Math.max(0, i)),
    [count],
  )
  const indexOf = useCallback(
    (v: number) => clampIndex(Math.round((v - min) / step)),
    [clampIndex, min, step],
  )

  const live = useRef(-1) // ligne actuellement au centre (mise à jour pendant le défilement)
  const silent = useRef(true) // true tant que le défilement vient d'une synchronisation, sans vibration
  const timer = useRef<number | undefined>(undefined)
  const drag = useRef<{ y: number; top: number; moved: boolean } | null>(null)
  const propIndex = useRef(indexOf(value))
  propIndex.current = indexOf(value)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  const setActive = useCallback((i: number) => {
    const el = scroller.current
    if (!el) return
    el.querySelector('[data-active="true"]')?.removeAttribute('data-active')
    el.querySelector(`[data-i="${i}"]`)?.setAttribute('data-active', 'true')
    live.current = i
  }, [])

  const centerIndex = useCallback(
    () => clampIndex(Math.round((scroller.current?.scrollTop ?? 0) / ITEM_H)),
    [clampIndex],
  )

  /** Fin de défilement : on communique la valeur centrale. */
  const commit = useCallback(() => {
    silent.current = false
    const i = centerIndex()
    setActive(i)
    if (i !== propIndex.current) onChangeRef.current(min + i * step)
  }, [centerIndex, setActive, min, step])

  const scrollToIndex = useCallback((i: number, smooth: boolean) => {
    scroller.current?.scrollTo({
      top: i * ITEM_H,
      behavior: smooth && !reduceMotion() ? 'smooth' : 'auto',
    })
  }, [])

  // Synchronisation avec la valeur reçue (affichage initial, changement extérieur).
  useLayoutEffect(() => {
    const el = scroller.current
    if (!el) return
    const i = indexOf(value)
    if (Math.abs(el.scrollTop - i * ITEM_H) > 1) {
      silent.current = true
      el.scrollTo({ top: i * ITEM_H, behavior: 'auto' })
    }
    setActive(i)
  }, [value, indexOf, setActive])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const hasScrollEnd = 'onscrollend' in window
    let raf = 0

    const onScroll = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0
          const i = centerIndex()
          if (i !== live.current) {
            setActive(i)
            if (!silent.current && !reduceMotion()) navigator.vibrate?.(5)
          }
        })
      }
      // Repli si `scrollend` n'existe pas : on valide après un court temps sans défilement.
      if (!hasScrollEnd) {
        window.clearTimeout(timer.current)
        timer.current = window.setTimeout(commit, 140)
      }
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    if (hasScrollEnd) el.addEventListener('scrollend', commit)
    return () => {
      el.removeEventListener('scroll', onScroll)
      if (hasScrollEnd) el.removeEventListener('scrollend', commit)
      window.clearTimeout(timer.current)
      cancelAnimationFrame(raf)
    }
  }, [commit, centerIndex, setActive])

  // Glisser à la souris (le défilement tactile et la molette sont natifs).
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !scroller.current) return
    drag.current = { y: e.clientY, top: scroller.current.scrollTop, moved: false }
    scroller.current.style.scrollSnapType = 'none'
    scroller.current.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || !scroller.current) return
    const dy = e.clientY - d.y
    if (Math.abs(dy) > 4) d.moved = true
    silent.current = false
    scroller.current.scrollTop = d.top - dy
  }
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || !scroller.current) return
    scroller.current.releasePointerCapture?.(e.pointerId)
    scroller.current.style.scrollSnapType = ''
    scrollToIndex(centerIndex(), true)
    // Le « click » qui suit un glisser ne doit pas recentrer une autre valeur.
    window.setTimeout(() => (drag.current = null), 0)
  }

  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    if (drag.current?.moved) return
    const el = scroller.current
    if (!el) return
    // La capture du pointeur (glisser souris) fait cibler le conteneur : on retrouve la ligne par sa position.
    const y = e.clientY - el.getBoundingClientRect().top + el.scrollTop - PAD
    const i = Math.min(count - 1, Math.max(0, Math.floor(y / ITEM_H)))
    silent.current = false
    scrollToIndex(i, true)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = propIndex.current
    const next: Record<string, number> = {
      ArrowUp: i + 1,
      ArrowDown: i - 1,
      PageUp: i + 10,
      PageDown: i - 10,
      Home: 0,
      End: count - 1,
    }
    if (!(e.key in next)) return
    e.preventDefault()
    const target = clampIndex(next[e.key])
    if (target === i) return
    silent.current = false
    scrollToIndex(target, true)
    onChange(min + target * step)
  }

  const text = valueText ? valueText(value) : `${value} ${unit}`

  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
      <span id={labelId} className="text-xs font-bold text-slate">
        {label}
      </span>
      <div
        role="spinbutton"
        tabIndex={0}
        aria-labelledby={labelId}
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuetext={text}
        onKeyDown={onKeyDown}
        className="relative w-full rounded-2xl bg-white"
        style={{ height: VISIBLE * ITEM_H }}
      >
        {/* Bande de sélection derrière les valeurs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 top-1/2 -translate-y-1/2 rounded-xl bg-sea-soft"
          style={{ height: ITEM_H }}
        />
        <div
          ref={scroller}
          tabIndex={-1}
          aria-hidden="true"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClick={onClick}
          className="wheel-mask relative h-full cursor-grab snap-y snap-mandatory overflow-y-auto overscroll-contain [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        >
          <div style={{ height: PAD }} />
          {values.map((v, i) => (
            <div
              key={v}
              data-i={i}
              className="group flex snap-center items-center justify-center text-lg font-bold tabular-nums text-slate select-none data-[active=true]:text-ink"
              style={{ height: ITEM_H }}
            >
              <span className="transition-transform duration-150 group-data-[active=true]:scale-125 group-data-[active=true]:font-extrabold">
                {v}
              </span>
            </div>
          ))}
          <div style={{ height: PAD }} />
        </div>
      </div>
      <span className="text-[13px] font-semibold text-slate">{unit}</span>
    </div>
  )
}
