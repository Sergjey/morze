/** Русская радиотелеграфная азбука Морзе (33 буквы, Ё = Е) */
export const MORSE_TABLE: Record<string, string> = {
  А: '.-',
  Б: '-...',
  В: '.--',
  Г: '--.',
  Д: '-..',
  Е: '.',
  Ж: '...-',
  З: '--..',
  И: '..',
  Й: '.---',
  К: '-.-',
  Л: '.-..',
  М: '--',
  Н: '-.',
  О: '---',
  П: '.--.',
  Р: '.-.',
  С: '...',
  Т: '-',
  У: '..-',
  Ф: '..-.',
  Х: '....',
  Ц: '-.-.',
  Ч: '---.',
  Ш: '----',
  Щ: '--..',
  Ъ: '--.-',
  Ы: '-.--',
  Ь: '-..-',
  Э: '..-..',
  Ю: '..--',
  Я: '.-.-',
}

export const ALL_LETTERS = Object.keys(MORSE_TABLE)

const morseToLetterMap = new Map<string, string>(
  Object.entries(MORSE_TABLE).map(([letter, code]) => [code, letter]),
)

export function letterToMorse(letter: string): string | undefined {
  const upper = letter.toUpperCase()
  if (upper === 'Ё') return MORSE_TABLE['Е']
  return MORSE_TABLE[upper]
}

export function morseToLetter(morse: string): string | undefined {
  return morseToLetterMap.get(morse)
}

export function isValidMorsePrefix(input: string, target: string): 'ok' | 'prefix' | 'wrong' {
  if (input === target) return 'ok'
  if (target.startsWith(input)) return 'prefix'
  return 'wrong'
}

export function randomLetterFrom(pool: string[]): string {
  return pool[Math.floor(Math.random() * pool.length)]!
}

export function randomWrongOptions(correct: string, pool: string[], count = 3): string[] {
  const others = pool.filter((l) => l !== correct)
  const shuffled = [...others].sort(() => Math.random() - 0.5)
  const options = shuffled.slice(0, count)
  options.push(correct)
  return options.sort(() => Math.random() - 0.5)
}
