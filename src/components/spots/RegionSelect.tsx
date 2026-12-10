import { useCallback, useState } from 'react'
import { useRegions, useZone } from '../../api/hooks'
import { ALL_REGIONS, zoneActions } from '../../lib/zoneStore'
import { ChevronDownIcon, PinIcon } from '../ui/icons'
import { Sheet } from '../ui/Sheet'
import { RegionList } from './RegionList'

/** Sélecteur de la région affichée : feuille modale sur mobile, menu déroulant sur PC. */
export function RegionSelect() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const { viewRegionId } = useZone()
  const { data: regions } = useRegions()

  const label =
    viewRegionId === ALL_REGIONS
      ? 'Toute la France'
      : (regions?.find((r) => r.id === viewRegionId)?.name ?? '…')

  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-11 items-center gap-1.5 rounded-full bg-ink-2 pr-3 pl-3 text-[13px] font-bold transition-colors hover:bg-ink-3 active:scale-[0.98]"
      >
        <PinIcon size={16} className="text-sky" />
        {label}
        <ChevronDownIcon size={16} className="text-mist" />
      </button>
      <Sheet open={open} onClose={close} title="Choisir une région" variant="popover">
        <RegionList
          withAll
          value={viewRegionId}
          onChange={(id) => {
            zoneActions.setView(id)
            close()
          }}
        />
      </Sheet>
    </div>
  )
}
