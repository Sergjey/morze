import type { App } from '../../app'

export function renderSettings(el: HTMLElement, app: App) {
  const { speed, sound } = app.save.settings

  el.innerHTML = `
    <button class="btn-back" data-action="back">← Назад</button>
    <h1>Настройки</h1>

    <div class="card settings-group">
      <div class="setting-row">
        <span>Скорость сигнала</span>
        <div class="speed-btns">
          <button class="btn btn-secondary ${speed === 'slow' ? 'active' : ''}" data-speed="slow">Медл.</button>
          <button class="btn btn-secondary ${speed === 'normal' ? 'active' : ''}" data-speed="normal">Норм.</button>
          <button class="btn btn-secondary ${speed === 'fast' ? 'active' : ''}" data-speed="fast">Быстр.</button>
        </div>
      </div>
      <div class="setting-row">
        <span>Звук</span>
        <button class="toggle ${sound ? 'on' : ''}" data-action="sound" aria-label="Звук"></button>
      </div>
    </div>

    <button class="btn btn-secondary" data-action="reset" style="color:var(--error)">Сбросить прогресс</button>
  `

  el.querySelector('[data-action="back"]')?.addEventListener('click', () => app.navigate('home'))

  el.querySelectorAll('[data-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = (btn as HTMLElement).dataset.speed as 'slow' | 'normal' | 'fast'
      app.updateSettings(s)
    })
  })

  el.querySelector('[data-action="sound"]')?.addEventListener('click', () => {
    app.updateSettings(undefined, !app.save.settings.sound)
  })

  el.querySelector('[data-action="reset"]')?.addEventListener('click', () => {
    if (confirm('Точно сбросить весь прогресс?')) app.resetProgress()
  })
}
