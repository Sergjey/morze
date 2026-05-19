import type { App } from '../../app'

export function renderHome(el: HTMLElement, app: App) {
  const xpNext = 100
  const xpInLevel = app.save.xp % xpNext
  const xpPercent = Math.min(100, (xpInLevel / xpNext) * 100)

  el.innerHTML = `
    <div class="logo">📡</div>
    <h1>Азбука Морзе</h1>
    <p class="subtitle">Научись передавать секретные послания!</p>

    <div class="card">
      <div class="stats-row">
        <div class="stat-item"><strong>${app.save.xp}</strong>XP</div>
        <div class="stat-item"><strong>${app.save.streakDays}</strong>дней</div>
        <div class="stat-item"><strong>${app.save.achievements.length}</strong>ачивок</div>
      </div>
      <div style="margin-top:12px">
        <div class="xp-bar-wrap"><div class="xp-bar" style="width:${xpPercent}%"></div></div>
      </div>
    </div>

    <div class="home-btns">
      <button class="btn btn-primary" data-action="play">▶ Играть</button>
      <button class="btn btn-secondary" data-action="achievements">🏆 Ачивки</button>
      <button class="btn btn-secondary" data-action="settings">⚙️ Настройки</button>
      ${!app.save.tutorialDone ? '<button class="btn btn-secondary" data-action="tutorial">📖 Обучение</button>' : ''}
    </div>
  `

  el.querySelector('[data-action="play"]')?.addEventListener('click', () => app.navigate('map'))
  el.querySelector('[data-action="achievements"]')?.addEventListener('click', () => app.navigate('achievements'))
  el.querySelector('[data-action="settings"]')?.addEventListener('click', () => app.navigate('settings'))
  el.querySelector('[data-action="tutorial"]')?.addEventListener('click', () => app.navigate('tutorial'))
}
