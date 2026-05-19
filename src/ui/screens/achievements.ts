import type { App } from '../../app'
import { ACHIEVEMENTS } from '../../game/achievements'

export function renderAchievements(el: HTMLElement, app: App) {
  const cards = ACHIEVEMENTS.map((ach) => {
    const unlocked = app.save.achievements.includes(ach.id)
    return `
      <div class="ach-card ${unlocked ? 'unlocked' : ''}">
        <div class="ach-icon">${unlocked ? ach.icon : '❓'}</div>
        <div class="ach-title">${unlocked ? ach.title : '???'}</div>
        <div class="ach-desc">${unlocked ? ach.description : 'Открой, играя'}</div>
      </div>
    `
  }).join('')

  el.innerHTML = `
    <button class="btn-back" data-action="back">← Назад</button>
    <h1>Ачивки</h1>
    <p class="subtitle">${app.save.achievements.length} из ${ACHIEVEMENTS.length}</p>
    <div class="achievements-grid">${cards}</div>
  `

  el.querySelector('[data-action="back"]')?.addEventListener('click', () => app.navigate('home'))
}
