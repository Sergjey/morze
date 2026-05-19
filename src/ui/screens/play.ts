import type { App } from '../../app'
import { getLevel } from '../../game/levels'
import { getModeLabel } from '../../game/modeLabels'
import { letterToMorse } from '../../morse/alphabet'
import { playMorse, playWord } from '../../morse/player'
import { isMorseComplete, validateMorseInput } from '../../morse/validator'
import { createMorsePad } from '../components/morsePad'

export function renderPlay(el: HTMLElement, app: App) {
  const session = app.session!
  const round = app.getCurrentRound()!
  const level = getLevel(session.levelId)!
  const idx = session.currentIndex + 1
  const total = session.rounds.length
  const modeLabel = getModeLabel(round.mode)

  el.innerHTML = `
    <button class="btn-back" data-action="back">← Выйти</button>
    <div class="progress-bar-wrap">
      <div class="progress-label"><span>Уровень ${level.id}: ${level.title}</span><span>${idx}/${total}</span></div>
      <div class="xp-bar-wrap"><div class="xp-bar" style="width:${(idx / total) * 100}%"></div></div>
    </div>
    <p class="subtitle">Режим: ${modeLabel}</p>

    <div class="play-area card" id="play-area"></div>

    <div class="hint-row">
      <button class="btn btn-secondary btn-small" data-action="hint">💡 Подсказка</button>
      <button class="btn btn-secondary btn-small" data-action="replay">🔊 Ещё раз</button>
    </div>

    <p class="feedback" id="feedback"></p>
  `

  const playArea = el.querySelector('#play-area') as HTMLElement
  const feedback = el.querySelector('#feedback') as HTMLElement

  let answered = false
  let padDestroy: (() => void) | null = null

  const showFeedback = (text: string, ok: boolean) => {
    feedback.textContent = text
    feedback.className = `feedback ${ok ? 'ok' : 'err'}`
  }

  const advance = (delay = 800) => {
    setTimeout(() => {
      answered = false
      app.nextRound()
    }, delay)
  }

  if (round.mode === 'listen' || round.mode === 'see' || round.mode === 'repeat' || round.mode === 'word') {
    const isWord = round.mode === 'word'
    const displayLetter = isWord ? round.word : round.letter
    const morseCode = round.morse ?? ''

    playArea.innerHTML = `
      ${round.mode === 'see' || round.mode === 'word' ? `<div class="morse-display">${isWord ? morseCode : morseCode}</div>` : ''}
      ${round.mode !== 'see' ? '<div class="lamp" id="lamp"></div>' : ''}
      ${round.mode === 'listen' || round.mode === 'repeat' ? `<p class="subtitle">Послушай и выбери букву</p>` : ''}
      ${isWord && round.mode !== 'see' ? `<p class="subtitle">Угадай слово (${round.word!.length} букв)</p>` : ''}
      ${isWord && round.mode === 'see' ? `<p class="subtitle">Какое это слово?</p>` : ''}
      ${round.mode === 'see' ? `<p class="subtitle">Какая это буква?</p>` : ''}
      <div class="options-grid" id="options"></div>
    `

    const lamp = playArea.querySelector('#lamp') as HTMLElement | null
    const optionsEl = playArea.querySelector('#options')!

    if (round.mode === 'listen' || round.mode === 'repeat') {
      if (isWord && round.word) {
        void playWord(round.word, app.save.settings.speed)
      } else {
        void playMorse(morseCode, app.save.settings.speed, (_, sym) => {
          if (lamp) {
            lamp.classList.add('on')
            setTimeout(() => lamp.classList.remove('on'), sym === '.' ? 120 : 360)
          }
        })
      }
    }

    const options = round.options!

    for (const opt of options) {
      const btn = document.createElement('button')
      btn.className = 'option-btn'
      btn.textContent = opt
      btn.addEventListener('click', () => {
        if (answered) return
        answered = true
        const correct = isWord ? opt === round.word : opt === round.letter
        btn.classList.add(correct ? 'correct' : 'wrong')
        playArea.querySelectorAll('.option-btn').forEach((b) => ((b as HTMLButtonElement).disabled = true))

        if (correct) {
          showFeedback('Отлично! 🎉', true)
          app.answerCorrect(round)
        } else {
          showFeedback(`Правильно: ${displayLetter}`, false)
          app.answerWrong(round)
        }
        advance()
      })
      optionsEl.appendChild(btn)
    }
  } else if (round.mode === 'write') {
    playArea.innerHTML = `
      <p class="subtitle">Набери код для буквы:</p>
      <div class="letter-display">${round.letter}</div>
      <div id="pad-container"></div>
    `

    const padContainer = playArea.querySelector('#pad-container') as HTMLElement
    const pad = createMorsePad(padContainer, {
      onInput: () => {},
      onClear: () => {},
      onCheck: () => {
        if (answered) return
        const input = pad.getInput()
        const status = validateMorseInput(input, round.letter!)
        if (status === 'prefix' && !isMorseComplete(input, round.letter!)) {
          showFeedback('Ещё немного…', false)
          return
        }
        answered = true
        if (isMorseComplete(input, round.letter!)) {
          showFeedback('Верно! 🎉', true)
          app.answerCorrect(round)
        } else {
          showFeedback(`Нужно: ${letterToMorse(round.letter!)}`, false)
          app.answerWrong(round)
        }
        advance()
      },
    })
    padDestroy = pad.destroy
  }

  el.querySelector('[data-action="back"]')?.addEventListener('click', () => {
    padDestroy?.()
    app.session = null
    app.navigate('map')
  })

  el.querySelector('[data-action="hint"]')?.addEventListener('click', () => app.useHint())
  el.querySelector('[data-action="replay"]')?.addEventListener('click', () => void app.playCurrentSound())
}
