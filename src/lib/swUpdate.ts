// Mise à jour du service worker : quand une nouvelle version prend le contrôle d'une page
// déjà contrôlée par l'ancienne, on recharge pour afficher la nouvelle version.
// (À la toute première installation, il n'y a pas de contrôleur : aucun rechargement.)
export function reloadOnServiceWorkerUpdate() {
  if (!('serviceWorker' in navigator) || !navigator.serviceWorker.controller) return
  let reloading = false
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading) return
    reloading = true
    window.location.reload()
  })
}
