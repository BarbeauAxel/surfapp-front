import { Link, useNavigate } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { PageContainer } from '../components/layout/PageContainer'
import { BoardShape } from '../components/ui/BoardShape'
import { BackIcon } from '../components/ui/icons'
import { Field, inputClass } from '../components/ui/Field'
import { Button, Card } from '../components/ui/primitives'
import { cn } from '../lib/cn'
import { boardTypeLabel, boardTypes } from '../lib/labels'
import type { BoardType } from '../types'

const fins = ['Single', 'Twin', '2+1', 'Thruster', 'Quad']

/** Formulaire d'ajout. Non branché : valider revient simplement à la liste. */
export default function NewBoardPage() {
  const navigate = useNavigate()
  const [type, setType] = useState<BoardType>('mid-length')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    void navigate({ to: '/planches' })
  }

  return (
    <form onSubmit={submit}>
      <PageContainer className="flex max-w-[640px] flex-col gap-5 pb-32 pt-[calc(env(safe-area-inset-top)+20px)] lg:pb-10 lg:pt-8">
        <div className="flex items-center gap-3">
          <Link
            to="/planches"
            aria-label="Retour à mes planches"
            className="flex size-11 items-center justify-center rounded-xl bg-white transition-transform active:scale-95"
          >
            <BackIcon size={20} />
          </Link>
          <h1 className="text-[26px] font-extrabold tracking-tight">
            Ajouter une planche
          </h1>
        </div>

        <Card className="flex flex-col gap-5">
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-xs font-bold text-slate">Type de planche</legend>
            <div className="grid grid-cols-3 gap-2">
              {boardTypes.map((t) => (
                <label
                  key={t}
                  className={cn(
                    'flex min-h-[84px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-[1.5px] p-2 text-center text-[13px] font-extrabold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sea',
                    type === t
                      ? 'border-sea bg-sea-soft text-q-tres-bon-fg'
                      : 'border-edge bg-white',
                  )}
                >
                  <input
                    type="radio"
                    name="type"
                    value={t}
                    checked={type === t}
                    onChange={() => setType(t)}
                    className="sr-only"
                  />
                  <BoardShape type={t} height={40} />
                  {boardTypeLabel[t]}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Longueur">
              {(id) => (
                <input
                  id={id}
                  className={inputClass}
                  placeholder="6'2"
                  autoComplete="off"
                />
              )}
            </Field>
            <Field label="Volume" unit="L">
              {(id) => (
                <input
                  id={id}
                  className={inputClass}
                  inputMode="decimal"
                  placeholder="32"
                  autoComplete="off"
                />
              )}
            </Field>
          </div>
          <Field label="Dimensions (largeur × épaisseur, en pouces)">
            {(id) => (
              <input
                id={id}
                className={inputClass}
                placeholder="19 ¾ × 2 ½"
                autoComplete="off"
              />
            )}
          </Field>
          <Field label="Ailerons">
            {(id) => (
              <select
                id={id}
                className={cn(inputClass, 'appearance-none')}
                defaultValue="Thruster"
              >
                {fins.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            )}
          </Field>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-bold">
            <input type="checkbox" name="isMain" className="size-6 shrink-0 accent-sea" />
            Définir comme planche principale
          </label>
        </Card>
      </PageContainer>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)] lg:static lg:mx-auto lg:max-w-[640px] lg:border-0 lg:bg-transparent lg:px-8 lg:pb-10 lg:pt-0">
        <Button type="submit" size="lg" className="w-full">
          Ajouter au quiver
        </Button>
      </div>
    </form>
  )
}
