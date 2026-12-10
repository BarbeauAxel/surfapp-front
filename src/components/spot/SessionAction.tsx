import { CheckIcon } from '../ui/icons'
import { Button } from '../ui/primitives'

/** Bouton « Enregistrer une session ». Non branché : il confirme seulement visuellement. */
export function SessionButton({ saved, onSave }: { saved: boolean; onSave: () => void }) {
  return (
    <Button
      variant="primary"
      size="lg"
      className="w-full"
      onClick={onSave}
      disabled={saved}
    >
      {saved ? (
        <>
          <CheckIcon size={18} /> Session enregistrée · +40 XP
        </>
      ) : (
        'Enregistrer une session · +40 XP'
      )}
    </Button>
  )
}

/** Barre fixe en bas d'écran sur mobile (au-dessus de la safe area). */
export function SessionBar({ saved, onSave }: { saved: boolean; onSave: () => void }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)] lg:hidden">
      <SessionButton saved={saved} onSave={onSave} />
      <p role="status" className="sr-only">
        {saved ? 'Session enregistrée (maquette)' : ''}
      </p>
    </div>
  )
}
