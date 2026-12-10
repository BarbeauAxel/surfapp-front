import { Link } from '@tanstack/react-router'
import { PageContainer } from '../components/layout/PageContainer'
import { buttonClass } from '../components/ui/primitives'

export function NotFoundPage() {
  return (
    <PageContainer className="flex min-h-[70dvh] flex-col items-center justify-center gap-4 py-16 text-center">
      <p className="text-6xl font-extrabold tracking-tight text-sea">404</p>
      <h1 className="text-2xl font-extrabold">Cette page n’existe pas</h1>
      <p className="max-w-sm text-slate">
        Le lien est peut-être erroné, ou la vague est déjà passée.
      </p>
      <Link to="/" className={buttonClass('primary', 'lg')}>
        Retour aux spots
      </Link>
    </PageContainer>
  )
}
