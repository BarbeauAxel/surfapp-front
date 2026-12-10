import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

/** Conteneur centré, largeur max ~1024 px sur grand écran. */
export function PageContainer({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mx-auto w-full max-w-[1024px] px-5 lg:px-8', className)}
      {...rest}
    />
  )
}

/** En-tête bleu nuit réutilisable (pleine largeur, contenu centré). */
export function DarkHeader({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <header className="bg-ink pt-[calc(env(safe-area-inset-top)+20px)] pb-5 text-white lg:pt-8 lg:pb-7">
      <PageContainer className={cn('flex flex-col gap-4', className)}>
        {children}
      </PageContainer>
    </header>
  )
}
