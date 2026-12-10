import { Link, type ErrorComponentProps } from '@tanstack/react-router'
import { PageContainer } from '../components/layout/PageContainer'
import { buttonClass } from '../components/ui/primitives'

export function RouteError({ error }: ErrorComponentProps) {
  return (
    <PageContainer className="flex min-h-[70dvh] flex-col items-center justify-center gap-4 py-16 text-center">
      <h1 className="text-2xl font-extrabold">Une erreur est survenue</h1>
      <p className="max-w-sm text-slate">
        {error instanceof Error ? error.message : 'Erreur inconnue.'}
      </p>
      <Link to="/" className={buttonClass('primary', 'lg')}>
        Retour aux spots
      </Link>
    </PageContainer>
  )
}
