import { letterToMorse, randomLetterFrom, randomWrongOptions } from '../morse/alphabet'
import type { LevelConfig, Round, RoundMode } from './types'
import { WORDS_BY_LEVEL } from './levels'

function pickMode(modes: RoundMode[]): RoundMode {
  return modes[Math.floor(Math.random() * modes.length)]!
}

export function generateRounds(level: LevelConfig): Round[] {
  const rounds: Round[] = []
  const words = WORDS_BY_LEVEL[level.id]

  for (let i = 0; i < level.roundsCount; i++) {
    let mode = pickMode(level.modes)

    if (words && words.length > 0 && (mode === 'word' || i % 3 === 2)) {
      const word = words[i % words.length]!
      const otherWords = words.filter((w) => w !== word)
      const wordOptions = [...otherWords.slice(0, 3), word].sort(() => Math.random() - 0.5)
      rounds.push({
        mode: 'word',
        word,
        morse: [...word].map((c) => letterToMorse(c) ?? '').join(' '),
        options: wordOptions,
      })
      continue
    }

    if (mode === 'word') mode = 'listen'

    const letter = randomLetterFrom(level.letters)
    const morse = letterToMorse(letter)!

    if (mode === 'listen' || mode === 'see' || mode === 'repeat') {
      rounds.push({
        mode,
        letter,
        morse,
        options: randomWrongOptions(letter, level.letters, 3),
      })
    } else {
      rounds.push({ mode: 'write', letter, morse })
    }
  }

  return rounds
}
