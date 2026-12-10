import { Card } from '../ui/primitives'

export function RentalTip() {
  return (
    <Card
      id="location"
      className="scroll-mt-20 flex flex-col gap-1 border border-dashed border-edge bg-transparent"
    >
      <h2 className="text-[15px] font-extrabold">Pas encore de planche ?</h2>
      <p className="text-[13px] leading-relaxed text-slate">
        Loue-en une à la journée dans un surf shop près de ton spot. Prends le volume
        conseillé ci-dessus : tu pourras tester plusieurs formes avant d’acheter.
      </p>
    </Card>
  )
}
