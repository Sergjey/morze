import type { App } from '../../app'
import { LEVELS } from '../../game/levels'
import { isLevelUnlocked } from '../../game/progress'
import { renderStars } from '../components/stars'

export function renderMap(el: HTMLElement, app: App) {
  const levelsHtml = LEVELS.map((level) => {
    const unlocked = isLevelUnlocked(app.save, level.id)
    const progress = app.save.levels[level.id]
    const stars = progress?.stars ?? 0

    return `
      <div class="level-card ${unlocked ? '' : 'locked'}" data-level="${level.id}" ${unlocked ? '' : 'aria-disabled="true"'}>
        <div class="level-num">${level.id}</div>
        <div class="level-info">
          <h3>${level.title}</h3>
          <p>${level.description}</p>
          ${stars > 0 ? renderStars(stars as 0 | 1 | 2 | 3) : ''}
        </div>
        ${unlocked ? '▶' : '🔒'}
      </div>
    `
  }).join('')

  el.innerHTML = `
    <button class="btn-back" data-action="back">← Назад</button>
    <h1>Уровни</h1>
    <p class="subtitle">Выбери уровень для прохождения</p>
    <div class="level-grid">${levelsHtml}</div>
  `

  el.querySelector('[data-action="back"]')?.addEventListener('click', () => app.navigate('home'))

  el.querySelectorAll('.level-card:not(.locked)').forEach((card) => {
    card.addEventListener('click', () => {
      const id = (card as HTMLElement).dataset.level
      if (id) app.startLevel(id)
    })
  })
}
