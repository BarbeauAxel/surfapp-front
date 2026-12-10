import { useNavigate } from '@tanstack/react-router'
import { useState, type ReactNode } from 'react'
import { useUser } from '../api/hooks'
import { InstallPrompt } from '../components/layout/InstallPrompt'
import { DarkHeader, PageContainer } from '../components/layout/PageContainer'
import { Card, Skeleton } from '../components/ui/primitives'
import { ChevronRightIcon } from '../components/ui/icons'
import { cn } from '../lib/cn'
import { skillLabel, surfingSinceLabel } from '../lib/labels'
import { resetOnboarding } from '../lib/onboarding'

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-3 border-b border-line py-2 last:border-b-0">
      <dt className="text-sm text-slate">{label}</dt>
      <dd className="text-right text-sm font-extrabold">{children}</dd>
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
                  <Row label="Âge">{user.age} ans</Row>
                  <Row label="Taille">{user.heightCm} cm</Row>
                  <Row label="Poids">{user.weightKg} kg</Row>
                  <Row label="Tu surfes depuis">
                    {surfingSinceLabel(user.surfingSince)}
                  </Row>
                  <Row label="Niveau">{skillLabel(user.level)}</Row>
                </dl>
              </Section>
              <Section title="Préférences">
                <dl>
                  <Row label="Zone">{user.preferences.homeRegionId}</Row>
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
                    className="font-bold text-sea underline"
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
    </>
  )
}
