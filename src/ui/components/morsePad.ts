export interface MorsePadCallbacks {
  onInput: (input: string) => void
  onCheck: () => void
  onClear: () => void
}

export interface MorsePadHandle {
  setInput: (s: string) => void
  getInput: () => string
  destroy: () => void
}

export function createMorsePad(
  container: HTMLElement,
  callbacks: MorsePadCallbacks,
): MorsePadHandle {
  let input = ''

  const inputEl = document.createElement('div')
  inputEl.className = 'morse-input'
  inputEl.textContent = '—'

  const pad = document.createElement('div')
  pad.className = 'morse-pad'

  const row1 = document.createElement('div')
  row1.className = 'morse-pad-row'

  const dotBtn = document.createElement('button')
  dotBtn.className = 'btn btn-dot'
  dotBtn.textContent = '· Точка'
  dotBtn.type = 'button'

  const dashBtn = document.createElement('button')
  dashBtn.className = 'btn btn-dash'
  dashBtn.textContent = '— Тире'
  dashBtn.type = 'button'

  row1.append(dotBtn, dashBtn)

  const row2 = document.createElement('div')
  row2.className = 'morse-pad-row'

  const clearBtn = document.createElement('button')
  clearBtn.className = 'btn btn-secondary btn-small'
  clearBtn.textContent = 'Стереть'
  clearBtn.type = 'button'

  const checkBtn = document.createElement('button')
  checkBtn.className = 'btn btn-primary btn-small'
  checkBtn.textContent = 'Проверить'
  checkBtn.type = 'button'

  row2.append(clearBtn, checkBtn)
  pad.append(inputEl, row1, row2)
  container.appendChild(pad)

  const updateDisplay = () => {
    inputEl.textContent = input || '—'
    callbacks.onInput(input)
  }

  dotBtn.addEventListener('click', () => {
    input += '.'
    updateDisplay()
  })

  dashBtn.addEventListener('click', () => {
    input += '-'
    updateDisplay()
  })

  clearBtn.addEventListener('click', () => {
    input = ''
    updateDisplay()
    callbacks.onClear()
  })

  checkBtn.addEventListener('click', () => callbacks.onCheck())

  const keyHandler = (e: KeyboardEvent) => {
    if (e.key === '.') {
      input += '.'
      updateDisplay()
    } else if (e.key === '-') {
      input += '-'
      updateDisplay()
    } else if (e.key === 'Backspace') {
      input = input.slice(0, -1)
      updateDisplay()
    } else if (e.key === 'Enter') {
      callbacks.onCheck()
    }
  }

  document.addEventListener('keydown', keyHandler)

  return {
    setInput(s: string) {
      input = s
      updateDisplay()
    },
    getInput: () => input,
    destroy: () => document.removeEventListener('keydown', keyHandler),
  }
}
