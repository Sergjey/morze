import type { App } from '../../app'
import { playMorse } from '../../morse/player'
import { resumeAudio } from '../../morse/player'

const STEPS = [
  {
    title: 'Что такое Морзе?',
    text: 'Буквы передают короткими и длинными сигналами. Короткий — точка (·), длинный — тире (—).',
    demo: '.',
  },
  {
    title: 'Буква Е и Т',
    text: 'Е — одна точка (·). Т — одно тире (—). Послушай!',
    demo: '.',
  },
  {
    title: 'Буква А',
    text: 'А — точка, потом тире (.-). Попробуй запомнить!',
    demo: '.-',
  },
]

export function renderTutorial(el: HTMLElement, app: App) {
  let step = 0

  const render = () => {
    const s = STEPS[step]!
    el.innerHTML = `
      <h1>Обучение</h1>
      <p class="subtitle">Шаг ${step + 1} из ${STEPS.length}</p>
      <div class="card tutorial-step">
        <h2>${s.title}</h2>
        <p>${s.text}</p>
        <div class="lamp" id="t-lamp"></div>
        <div class="morse-display">${s.demo}</div>
        <button class="btn btn-secondary" data-action="listen">🔊 Послушать</button>
      </div>
      <div style="display:flex;gap:10px">
        ${step > 0 ? '<button class="btn btn-secondary" data-action="prev">← Назад</button>' : ''}
        <button class="btn btn-primary" data-action="next" style="flex:1">
          ${step < STEPS.length - 1 ? 'Далее →' : 'Начать игру!'}
        </button>
      </div>
      <button class="btn-back" data-action="skip">Пропустить</button>
    `

    el.querySelector('[data-action="listen"]')?.addEventListener('click', () => {
      resumeAudio()
      const lamp = el.querySelector('#t-lamp')!
      void playMorse(s.demo, app.save.settings.speed, () => {
        lamp.classList.add('on')
        setTimeout(() => lamp.classList.remove('on'), 200)
      })
    })

    el.querySelector('[data-action="prev"]')?.addEventListener('click', () => {
      step--
      render()
    })

    el.querySelector('[data-action="next"]')?.addEventListener('click', () => {
      if (step < STEPS.length - 1) {
        step++
        render()
      } else {
        app.completeTutorial()
      }
    })

    el.querySelector('[data-action="skip"]')?.addEventListener('click', () => app.completeTutorial())
  }

  render()
}
