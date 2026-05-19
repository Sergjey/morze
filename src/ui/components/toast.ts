import { getAchievement } from '../../game/achievements'

export function showToast(message: string, duration = 3000): void {
  const existing = document.querySelector('.toast')
  existing?.remove()

  const el = document.createElement('div')
  el.className = 'toast'
  el.textContent = message
  document.body.appendChild(el)
  setTimeout(() => el.remove(), duration)
}

export function showAchievementToast(ids: string[]): void {
  for (const id of ids) {
    const ach = getAchievement(id)
    if (ach) {
      setTimeout(
        () => showToast(`${ach.icon} Ачивка: ${ach.title}`),
        ids.indexOf(id) * 500,
      )
    }
  }
}

export function showConfetti(): void {
  const container = document.createElement('div')
  container.className = 'confetti'
  const colors = ['#38bdf8', '#4ade80', '#fbbf24', '#a78bfa', '#f87171']
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement('div')
    piece.className = 'confetti-piece'
    piece.style.left = `${Math.random() * 100}%`
    piece.style.top = `${-10 + Math.random() * 20}%`
    piece.style.background = colors[i % colors.length]!
    piece.style.animationDelay = `${Math.random() * 0.5}s`
    container.appendChild(piece)
  }
  document.body.appendChild(container)
  setTimeout(() => container.remove(), 2000)
}
