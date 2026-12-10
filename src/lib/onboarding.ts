const KEY = 'houle:onboarding-done'

// localStorage peut être indisponible (navigation privée, stockage bloqué).
export function hasCompletedOnboarding(): boolean {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return true // en cas de doute on n'enferme pas l'utilisateur dans l'onboarding
  }
}

export function markOnboardingDone(): void {
  try {
    localStorage.setItem(KEY, '1')
  } catch {
    /* ignoré : le parcours sera simplement reproposé */
  }
}

export function resetOnboarding(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* ignoré */
  }
}
