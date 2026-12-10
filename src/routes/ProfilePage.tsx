import { useNavigate } from '@tanstack/react-router'
import { useState, type ReactNode } from 'react'
import { useRegions, useUser, useZone } from '../api/hooks'
import { InstallPrompt } from '../components/layout/InstallPrompt'
import { DarkHeader, PageContainer } from '../components/layout/PageContainer'
import { RegionList } from '../components/spots/RegionList'
import { Sheet } from '../components/ui/Sheet'
import { WheelPicker } from '../components/ui/WheelPicker'
import { Button, Card, Skeleton } from '../components/ui/primitives'
import { ChevronRightIcon } from '../components/ui/icons'
import { cn } from '../lib/cn'
import { skillLabel, surfingSinceLabel } from '../lib/labels'
import { resetOnboarding } from '../lib/onboarding'
import { zoneActions } from '../lib/zoneStore'

function Row({
  label,
  children,
  onEdit,
}: {
  label: string
  children: ReactNode
  /** Si présent, la valeur devient un bouton qui ouvre l'édition. */
  onEdit?: () => void
}) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-3 border-b border-line py-2 last:border-b-0">
      <dt className="text-sm text-slate">{label}</dt>
      <dd className="text-right text-sm font-extrabold">
        {onEdit ? (
          <button
            type="button"
            onClick={onEdit}
            aria-label={`Modifier : ${label}`}
            className="-my-2 -mr-2 flex min-h-11 items-center gap-1 rounded-xl py-2 pr-2 pl-3 text-right transition-colors hover:bg-foam"
          >
            {children}
            <ChevronRightIcon size={16} />
          </button>
        ) : (
          children
        )}
      </dd>
    </div>
  )
}

type Metric = 'age' | 'height' | 'weight'
const metrics: Record<
  Metric,
  { label: string; unit: string; min: number; max: number; text: (v: number) => string }
> = {
  age: { label: 'Âge', unit: 'ans', min: 8, max: 90, text: (v) => `${v} ans` },
  height: {
    label: 'Taille',
    unit: 'cm',
    min: 120,
    max: 215,
    text: (v) => `${v} centimètres`,
  },
  weight: {
    label: 'Poids',
    unit: 'kg',
    min: 30,
    max: 150,
    text: (v) => `${v} kilogrammes`,
  },
}

/** Contenu de la feuille : monté à chaque ouverture, donc le brouillon repart de la valeur actuelle. */
function MetricEditor({
  metric,
  initial,
  onSave,
}: {
  metric: Metric
  initial: number
  onSave: (v: number) => void
}) {
  const [draft, setDraft] = useState(initial)
  const m = metrics[metric]
  return (
    <div className="flex flex-col gap-4 pt-2">
      <div className="mx-auto w-40">
        <WheelPicker
          label={m.label}
          unit={m.unit}
          min={m.min}
          max={m.max}
          value={draft}
          onChange={setDraft}
          valueText={m.text}
        />
      </div>
      <Button size="lg" className="w-full" onClick={() => onSave(draft)}>
        Valider
      </Button>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="flex flex-col gap-1">
      <h2 className="text-base font-extrabold">{title}</h2>
      {children}
    </Card>
  )
}

/** Interrupteur accessible (non branché). */
function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="relative flex h-11 w-14 items-center"
    >
      <span
        className={cn(
          'h-7 w-12 rounded-full transition-colors',
          checked ? 'bg-sea' : 'bg-edge',
        )}
      />
      <span
        className={cn(
          'absolute top-1/2 left-1 size-6 -translate-y-1/2 rounded-full bg-white shadow transition-transform',
          checked && 'translate-x-5',
        )}
      />
    </button>
  )
}

export default function ProfilePage() {
  const { data: user } = useUser()
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState<boolean | null>(null)
  const { data: regions } = useRegions()
  const { homeRegionId } = useZone()
  // Modifications locales (maquette : rien n'est envoyé au serveur).
  const [edits, setEdits] = useState<Partial<Record<Metric, number>>>({})
  const [editing, setEditing] = useState<Metric | null>(null)
  const [zoneOpen, setZoneOpen] = useState(false)
  const current = (m: Metric): number =>
    edits[m] ??
    (m === 'age' ? user?.age : m === 'height' ? user?.heightCm : user?.weightKg) ??
    0
  const regionName = regions?.find((r) => r.id === homeRegionId)?.name ?? '…'
  // Garde la dernière mesure éditée pour le titre pendant l'animation de fermeture.
  const metricShown = editing ?? 'age'

  const redoOnboarding = () => {
    resetOnboarding()
    void navigate({ to: '/bienvenue' })
  }

  return (
    <>
      <DarkHeader>
        <h1 className="text-[26px] font-extrabold tracking-tight lg:text-3xl">Profil</h1>
        {user ? (
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="flex size-14 items-center justify-center rounded-full bg-ink-2 text-2xl font-extrabold text-sky"
            >
              {user.firstName.charAt(0)}
            </span>
            <div className="flex flex-col">
              <span className="text-lg font-extrabold">{user.firstName}</span>
              <span className="text-[13px] text-mist">
                Niveau {skillLabel(user.level).toLowerCase()}
              </span>
            </div>
          </div>
        ) : (
          <Skeleton className="h-14 bg-ink-2" />
        )}
      </DarkHeader>

      <PageContainer className="flex flex-col gap-4 py-4 pb-6 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:py-6">
        {!user ? (
          <>
            <Skeleton className="h-48 bg-white" />
            <Skeleton className="h-48 bg-white" />
          </>
        ) : (
          <>
            <div className="contents lg:flex lg:flex-col lg:gap-4">
              <Section title="Infos physiques">
                <dl>
                  <Row label="Âge" onEdit={() => setEditing('age')}>
                    {current('age')} ans
                  </Row>
                  <Row label="Taille" onEdit={() => setEditing('height')}>
                    {current('height')} cm
                  </Row>
                  <Row label="Poids" onEdit={() => setEditing('weight')}>
                    {current('weight')} kg
                  </Row>
                  <Row label="Tu surfes depuis">
                    {surfingSinceLabel(user.surfingSince)}
                  </Row>
                  <Row label="Niveau">{skillLabel(user.level)}</Row>
                </dl>
              </Section>
              <Section title="Préférences">
                <dl>
                  <Row label="Zone habituelle" onEdit={() => setZoneOpen(true)}>
                    {regionName}
                  </Row>
                  <Row label="Distance maximum">{user.preferences.maxDistanceKm} km</Row>
                  <Row label="Alertes de bonnes conditions">
                    <Switch
                      label="Alertes de bonnes conditions"
                      checked={notifications ?? user.preferences.notifications}
                      onChange={setNotifications}
                    />
                  </Row>
                </dl>
              </Section>
            </div>
            <div className="contents lg:flex lg:flex-col lg:gap-4">
              <InstallPrompt />
              <Card className="p-0">
                <button
                  type="button"
                  onClick={redoOnboarding}
                  className="flex min-h-14 w-full items-center justify-between gap-3 rounded-card px-3.5 text-left text-[15px] font-extrabold text-sea transition-colors hover:bg-foam"
                >
                  Refaire l’onboarding
                  <ChevronRightIcon size={18} />
                </button>
              </Card>
              <Section title="Sources des données">
                <p className="text-[13px] leading-relaxed text-slate">
                  Prévisions marines et météo :{' '}
                  <a
                    href="https://open-meteo.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-my-3.5 inline-block py-3.5 font-bold text-sea underline"
                  >
                    Open-Meteo
                  </a>{' '}
                  (licence CC BY 4.0). Les valeurs affichées dans cette maquette sont
                  fictives.
                </p>
              </Section>
            </div>
          </>
        )}
      </PageContainer>

      <Sheet
        open={editing !== null}
        onClose={() => setEditing(null)}
        title={`Modifier : ${metrics[metricShown].label.toLowerCase()}`}
      >
        {editing && (
          <MetricEditor
            metric={editing}
            initial={current(editing)}
            onSave={(v) => {
              setEdits((e) => ({ ...e, [editing]: v }))
              setEditing(null)
            }}
          />
        )}
      </Sheet>
      <Sheet
        open={zoneOpen}
        onClose={() => setZoneOpen(false)}
        title="Où surfes-tu le plus souvent ?"
      >
        <RegionList
          value={homeRegionId}
          onChange={(id) => {
            zoneActions.setHome(id)
            setZoneOpen(false)
          }}
          className="pt-2"
        />
      </Sheet>
    </>
  )
}
