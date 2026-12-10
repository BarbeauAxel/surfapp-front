import { useNavigate } from '@tanstack/react-router'
import { useLocateRegion, useZone } from '../api/hooks'
import { useEffect, useRef, useState } from 'react'
import { RegionList } from '../components/spots/RegionList'
import { BoardShape } from '../components/ui/BoardShape'
import { ChoiceCard } from '../components/ui/ChoiceCard'
import { WheelPicker } from '../components/ui/WheelPicker'
import {
  BackIcon,
  BoardIcon,
  CrosshairIcon,
  TrophyIcon,
  WavesIcon,
} from '../components/ui/icons'
import { Button } from '../components/ui/primitives'
import { cn } from '../lib/cn'
import {
  boardTypeLabel,
  boardTypes,
  skillLevels,
  surfingSinceOptions,
} from '../lib/labels'
import { markOnboardingDone } from '../lib/onboarding'
import { zoneActions } from '../lib/zoneStore'
import type { BoardType, SkillLevel, SurfingSince } from '../types'

const STEPS = 5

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
    { Icon: WavesIcon, text: 'Un score clair pour chaque spot de France' },
    { Icon: BoardIcon, text: 'La planche de ton quiver adaptée aux conditions' },
    { Icon: TrophyIcon, text: 'Une progression douce, une session par semaine suffit' },
  ]
  return (
    <>
      <img src="/icon.svg" alt="" width={64} height={64} className="rounded-2xl" />
      <Intro
        title="Bienvenue sur Houle"
        text="Les prévisions de surf sur toutes les côtes françaises, pensées pour ton niveau et ta planche."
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
  const [age, setAge] = useState(25)
  const [height, setHeight] = useState(175)
  const [weight, setWeight] = useState(70)
  const [since, setSince] = useState<SurfingSince>('1-3-ans')
  const [level, setLevel] = useState<SkillLevel>('intermediaire')
  const [boardType, setBoardType] = useState<BoardType>('mid-length')
  const { homeRegionId } = useZone()
  const locate = useLocateRegion()
  const [located, setLocated] = useState<string | null>(null)
  const root = useRef<HTMLDivElement>(null)

  // À chaque étape, le focus revient sur le titre (lecteurs d'écran, clavier).
  useEffect(() => {
    root.current
      ?.querySelector<HTMLElement>('[data-step-title]')
      ?.focus({ preventScroll: true })
  }, [step])

  const finish = (noBoard = false) => {
    markOnboardingDone()
    if (noBoard) void navigate({ to: '/planches', hash: 'location' })
    else void navigate({ to: '/' })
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
              className="grid flex-1 grid-cols-5 gap-1.5"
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
                  <WheelPicker
                    label="Âge"
                    unit="ans"
                    min={8}
                    max={90}
                    value={age}
                    onChange={setAge}
                    valueText={(v) => `${v} ans`}
                  />
                  <WheelPicker
                    label="Taille"
                    unit="cm"
                    min={120}
                    max={215}
                    value={height}
                    onChange={setHeight}
                    valueText={(v) => `${v} centimètres`}
                  />
                  <WheelPicker
                    label="Poids"
                    unit="kg"
                    min={30}
                    max={150}
                    value={weight}
                    onChange={setWeight}
                    valueText={(v) => `${v} kilogrammes`}
                  />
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
                            : 'border-2 border-control',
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
                  title="Où surfes-tu le plus souvent ?"
                  text="On t’affiche d’abord les spots de cette zone et on calcule les distances depuis celle-ci."
                />
                <Button
                  variant="soft"
                  size="md"
                  className="w-full gap-2"
                  disabled={locate.isPending}
                  onClick={() =>
                    locate.mutate(undefined, {
                      onSuccess: (r) => {
                        zoneActions.setHome(r.id)
                        setLocated(r.name)
                      },
                    })
                  }
                >
                  <CrosshairIcon size={18} />
                  {locate.isPending ? 'Localisation…' : 'Utiliser ma position'}
                </Button>
                <p role="status" className="-mt-2 text-xs text-slate">
                  {located ? `Zone la plus proche : ${located}.` : ''}
                </p>
                <RegionList value={homeRegionId} onChange={zoneActions.setHome} />
              </>
            )}

            {step === 5 && (
              <>
                <Intro
                  title="Ta planche"
                  text="Celle avec laquelle tu surfes le plus souvent. Tu pourras ajouter tes autres planches ensuite, depuis l’onglet Planches."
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
              onClick={() => finish(true)}
            >
              Je n’ai pas encore de planche
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
