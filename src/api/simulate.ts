/** Délai simulé des « appels réseau » de la maquette (ms). */
export const SIMULATED_DELAY_MS = 300

/** Renvoie `value` après un court délai. Seule cette fonction change quand le back existe. */
export function simulate<T>(value: T, ms: number = SIMULATED_DELAY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms))
}

export class NotFoundError extends Error {
  constructor(what: string) {
    super(`${what} introuvable`)
    this.name = 'NotFoundError'
  }
}
