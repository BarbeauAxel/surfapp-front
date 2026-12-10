import { useInstall } from '../../lib/install'
import { DownloadIcon, ShareIcon } from '../ui/icons'
import { Button, Card } from '../ui/primitives'

/** Bouton « Installer » (Android / PC) ou aide « Sur l'écran d'accueil » (iOS). */
export function InstallPrompt({ compact = false }: { compact?: boolean }) {
  const { canPrompt, showIosHelp, install } = useInstall()

  if (canPrompt) {
    return compact ? (
      <Button variant="soft" size="md" className="w-full" onClick={() => void install()}>
        <DownloadIcon size={18} />
        Installer l’app
      </Button>
    ) : (
      <Card className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h2 className="text-base font-extrabold">Installer Houle</h2>
          <p className="text-[13px] text-slate">
            Accès direct depuis ton écran d’accueil, même hors ligne.
          </p>
        </div>
        <Button size="md" className="shrink-0" onClick={() => void install()}>
          <DownloadIcon size={18} />
          Installer
        </Button>
      </Card>
    )
  }

  if (showIosHelp) {
    return (
      <Card className="flex flex-col gap-1.5">
        <h2 className="text-base font-extrabold">Installer Houle sur iPhone</h2>
        <p className="flex flex-wrap items-center gap-1.5 text-[13px] leading-relaxed text-slate">
          Touche
          <span className="inline-flex items-center gap-1 rounded-md bg-foam px-1.5 py-0.5 font-bold text-ink">
            <ShareIcon size={14} /> Partager
          </span>
          puis <strong className="text-ink">« Sur l’écran d’accueil »</strong>.
        </p>
      </Card>
    )
  }

  return null
}
