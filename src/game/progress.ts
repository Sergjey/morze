import type { GameSession, LevelProgress, SaveData, StarRating } from './types'
import { getLevel } from './levels'

const MASTERED_MIN = 5
const MASTERED_ACCURACY = 0.8

export function isLevelUnlocked(save: SaveData, levelId: string): boolean {
  const level = getLevel(levelId)
  if (!level) return false
  if (!level.unlockAfter) return true
  const prev = save.levels[level.unlockAfter]
  return prev?.completed === true
}

export function recordLetterResult(save: SaveData, letter: string, correct: boolean): SaveData {
  const stats = save.letters[letter] ?? { correct: 0, wrong: 0, mastered: false }
  if (correct) stats.correct++
  else stats.wrong++
  const total = stats.correct + stats.wrong
  stats.mastered =
    stats.correct >= MASTERED_MIN &&
    total > 0 &&
    stats.correct / total >= MASTERED_ACCURACY
  return {
    ...save,
    letters: { ...save.letters, [letter]: stats },
  }
}

export function calcStars(
  scorePercent: number,
  hintsUsed: number,
  maxStreak: number,
  passScore: number,
): StarRating {
  if (scorePercent < passScore) return 0
  if (scorePercent >= 100 || maxStreak >= 5) return 3
  if (scorePercent >= 85 && hintsUsed === 0) return 2
  return 1
}

export function finishLevel(
  save: SaveData,
  session: GameSession,
  passScore: number,
  xpReward: number,
): { save: SaveData; stars: StarRating; scorePercent: number } {
  const total = session.rounds.length
  const scorePercent = total > 0 ? Math.round((session.correct / total) * 100) : 0
  const stars = calcStars(scorePercent, session.hintsUsed, session.maxStreak, passScore)
  const prev = save.levels[session.levelId] ?? { stars: 0 as StarRating, bestScore: 0, completed: false }
  const newStars = Math.max(prev.stars, stars) as StarRating

  const updated: LevelProgress = {
    stars: newStars,
    bestScore: Math.max(prev.bestScore, scorePercent),
    completed: stars >= 1 || prev.completed,
  }

  const xpGain = stars > 0 ? xpReward + stars * 10 : 0

  return {
    save: {
      ...save,
      xp: save.xp + xpGain,
      levels: { ...save.levels, [session.levelId]: updated },
    },
    stars,
    scorePercent,
  }
}
