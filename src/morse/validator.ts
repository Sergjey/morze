import { isValidMorsePrefix, letterToMorse } from './alphabet'

export function validateMorseInput(input: string, letter: string): 'ok' | 'prefix' | 'wrong' {
  const target = letterToMorse(letter)
  if (!target) return 'wrong'
  return isValidMorsePrefix(input, target)
}

export function isMorseComplete(input: string, letter: string): boolean {
  return validateMorseInput(input, letter) === 'ok'
}
