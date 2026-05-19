import type { App } from '../../app'
import { getLevel } from '../../game/levels'
import { renderStars } from '../components/stars'

export function renderResult(el: HTMLElement, app: App) {
  const result = app.lastResult!
  const level = getLevel(app.session?.levelId ?? '')!

  const messages: Record<number, string> = {
    0: 'Попробуй ещё раз!',
    1: 'Молодец, уровень пройден!',
    2: 'Отличный результат!',
    3: 'Идеально! Ты звезда!',
  }

  el.innerHTML = `
    <h1>Итог уровня</h1>
    <p class="subtitle">${level.title}</p>
    <div class="result-stars">${renderStars(result.stars)}</div>
    <div class="card" style="text-align:center">
      <p style="font-size:2rem;font-weight:800">${result.scorePercent}%</p>
      <p class="subtitle">${messages[result.stars]}</p>
      <p style="margin-top:12px;color:var(--accent)">+${result.xpGain} XP</p>
    </div>
    <button class="btn btn-primary" data-action="map">К уровням</button>
    <button class="btn btn-secondary" data-action="retry">Играть снова</button>
    <button class="btn btn-secondary" data-action="home">На главную</button>
  `

  const levelId = app.session?.levelId
  app.session = null

  el.querySelector('[data-action="map"]')?.addEventListener('click', () => app.navigate('map'))
  el.querySelector('[data-action="home"]')?.addEventListener('click', () => app.navigate('home'))
  el.querySelector('[data-action="retry"]')?.addEventListener('click', () => {
    if (levelId) app.startLevel(levelId)
  })
}
