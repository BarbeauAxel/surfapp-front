import { useNavigate } from '@tanstack/react-router'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { BoardShape } from '../components/ui/BoardShape'
import { Field, inputClass } from '../components/ui/Field'
import { BackIcon, BoardIcon, TrophyIcon, WavesIcon } from '../components/ui/icons'
import { Button } from '../components/ui/primitives'
import { cn } from '../lib/cn'
import {
  boardTypeLabel,
  boardTypes,
  skillLevels,
  surfingSinceOptions,
} from '../lib/labels'
import { markOnboardingDone } from '../lib/onboarding'
import type { BoardType, SkillLevel, SurfingSince } from '../types'

const STEPS = 4

/** Choix unique en cartes, avec vrais boutons radio (clavier et lecteurs d'écran). */
function ChoiceCard({
  name,
  checked,
  onChange,
  children,
  className,
}: {
  name: string
  checked: boolean
  onChange: () => void
  children: ReactNode
  className?: string
}) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-center justify-between gap-3 rounded-xl border-[1.5px] px-3.5 text-left transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sea',
        checked ? 'border-sea bg-sea-soft' : 'border-edge bg-white',
        className,
      )}
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      {children}
    </label>
  )
}

function Intro({ title, text }: { title: string; text?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <h1
        data-step-title
        tabIndex={-1}
        className="text-[28px] leading-[1.15] font-extrabold tracking-tight outline-none"
      >
        {title}
      </h1>
      {text && <p className="text-sm leading-relaxed text-slate">{text}</p>}
    </div>
  )
}

function Welcome() {
  const features = [
    { Icon: WavesIcon, text: 'Un score clair pour chaque spot de Vendée' },
    { Icon: BoardIcon, text: 'La planche de ton quiver adaptée aux conditions' },
    { Icon: TrophyIcon, text: 'Une progression douce, une session par semaine suffit' },
  ]
  return (
    <>
      <img src="/icon.svg" alt="" width={64} height={64} className="rounded-2xl" />
      <Intro
        title="Bienvenue sur Houle"
        text="Les prévisions de surf en Vendée, pensées pour ton niveau et ta planche."
      />
      <ul className="flex flex-col gap-3">
        {features.map(({ Icon, text }) => (
          <li key={text} className="flex items-center gap-3 text-sm font-semibold">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sea-soft text-sea">
              <Icon size={20} />
            </span>
            {text}
          </li>
        ))}
      </ul>
    </>
  )
}

export default function OnboardingPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [age, setAge] = useState('28')
  const [height, setHeight] = useState('178')
  const [weight, setWeight] = useState('74')
  const [since, setSince] = useState<SurfingSince>('1-3-ans')
  const [level, setLevel] = useState<SkillLevel>('intermediaire')
  const [boardType, setBoardType] = useState<BoardType>('mid-length')
  const root = useRef<HTMLDivElement>(null)

  // À chaque étape, le focus revient sur le titre (lecteurs d'écran, clavier).
  useEffect(() => {
    root.current
      ?.querySelector<HTMLElement>('[data-step-title]')
      ?.focus({ preventScroll: true })
  }, [step])

  const finish = () => {
    markOnboardingDone()
    void navigate({ to: '/' })
  }
  const next = () => (step === STEPS ? finish() : setStep((s) => s + 1))

  return (
    <div className="min-h-dvh bg-white lg:flex lg:items-center lg:justify-center lg:bg-foam lg:p-6">
      <div
        ref={root}
        className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col lg:min-h-0 lg:rounded-3xl lg:bg-white lg:p-8 lg:shadow-[0_8px_32px_rgba(11,31,51,0.08)]"
      >
        <div className="flex flex-col gap-5 px-6 pt-[calc(env(safe-area-inset-top)+20px)] lg:px-0 lg:pt-0">
          <div className="flex items-center gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                aria-label="Étape précédente"
                className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-foam transition-transform active:scale-95"
              >
                <BackIcon size={20} />
              </button>
            ) : (
              <span className="size-11 shrink-0" aria-hidden="true" />
            )}
            <div
              role="progressbar"
              aria-label="Progression de l'onboarding"
              aria-valuemin={1}
              aria-valuemax={STEPS}
              aria-valuenow={step}
              aria-valuetext={`Étape ${step} sur ${STEPS}`}
              className="grid flex-1 grid-cols-4 gap-1.5"
            >
              {Array.from({ length: STEPS }, (_, i) => (
                <span
                  key={i}
                  className={cn(
                    'h-1.5 rounded-full transition-colors',
                    i < step ? 'bg-sea' : 'bg-line',
                  )}
                />
              ))}
            </div>
          </div>

          <div key={step} className="animate-sheet-in flex flex-col gap-5 pb-6">
            {step === 1 && <Welcome />}

            {step === 2 && (
              <>
                <Intro
                  title="Parle-nous un peu de toi"
                  text="Ces infos servent à calculer le volume de planche qui te convient. Tu pourras les modifier à tout moment."
                />
                <div className="grid grid-cols-3 gap-2.5">
                  <Field label="Âge" unit="ans">
                    {(id) => (
                      <input
                        id={id}
                        className={inputClass}
                        inputMode="numeric"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                      />
                    )}
                  </Field>
                  <Field label="Taille" unit="cm">
                    {(id) => (
                      <input
                        id={id}
                        className={inputClass}
                        inputMode="numeric"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                      />
                    )}
                  </Field>
                  <Field label="Poids" unit="kg">
                    {(id) => (
                      <input
                        id={id}
                        className={inputClass}
                        inputMode="numeric"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                      />
                    )}
                  </Field>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <Intro title="Tu surfes depuis" />
                <fieldset className="flex flex-col gap-2">
                  <legend className="sr-only">Ancienneté de pratique</legend>
                  <div className="grid grid-cols-4 gap-2">
                    {surfingSinceOptions.map((o) => (
                      <ChoiceCard
                        key={o.value}
                        name="since"
                        checked={since === o.value}
                        onChange={() => setSince(o.value)}
                        className="h-11 justify-center px-1 text-[13px] font-extrabold whitespace-nowrap"
                      >
                        {o.label}
                      </ChoiceCard>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="flex flex-col gap-2">
                  <legend className="mb-2 text-xs font-bold text-slate">
                    Ton niveau
                  </legend>
                  {skillLevels.map((l) => (
                    <ChoiceCard
                      key={l.value}
                      name="level"
                      checked={level === l.value}
                      onChange={() => setLevel(l.value)}
                      className="min-h-[60px] py-2"
                    >
                      <span className="flex flex-col gap-0.5">
                        <span className="text-[15px] font-extrabold">{l.label}</span>
                        <span className="text-xs text-slate">{l.hint}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'size-5 shrink-0 rounded-full bg-white',
                          level === l.value
                            ? 'border-[6px] border-sea'
                            : 'border-2 border-[#C3CED9]',
                        )}
                      />
                    </ChoiceCard>
                  ))}
                </fieldset>
              </>
            )}

            {step === 4 && (
              <>
                <Intro
                  title="Ta première planche"
                  text="Choisis le type de planche que tu utilises le plus. Tu pourras compléter son volume et ses dimensions plus tard."
                />
                <fieldset>
                  <legend className="sr-only">Type de planche</legend>
                  <div className="grid grid-cols-3 gap-2">
                    {boardTypes.map((t) => (
                      <ChoiceCard
                        key={t}
                        name="board"
                        checked={boardType === t}
                        onChange={() => setBoardType(t)}
                        className="min-h-[84px] flex-col justify-center gap-1.5 px-2 text-center text-[13px] font-extrabold"
                      >
                        <BoardShape type={t} height={40} />
                        {boardTypeLabel[t]}
                      </ChoiceCard>
                    ))}
                  </div>
                </fieldset>
              </>
            )}
          </div>
        </div>

        <div className="sticky bottom-0 mt-auto flex flex-col gap-1 bg-white px-6 pt-3 pb-[calc(env(safe-area-inset-bottom)+20px)] lg:static lg:px-0 lg:pb-0">
          <Button size="lg" className="h-[54px] w-full text-base" onClick={next}>
            {step === 1 ? 'Commencer' : step === STEPS ? 'Terminer' : 'Continuer'}
          </Button>
          {step === STEPS && (
            <Button
              variant="soft"
              size="md"
              className="w-full border-0 bg-transparent text-slate"
              onClick={finish}
            >
              Je n’ai pas de planche
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
