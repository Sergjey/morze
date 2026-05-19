import { ALL_LETTERS } from '../morse/alphabet'
import type { AchievementDef, SaveData, StarRating } from './types'

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first_letter', title: 'Первый сигнал', description: 'Угадал первую букву', icon: '🎯' },
  { id: 'streak_5', title: 'Серия 5', description: '5 правильных ответов подряд', icon: '🔥' },
  { id: 'level_1_done', title: 'Старт', description: 'Пройден уровень 1', icon: '🚀' },
  { id: 'level_5_done', title: 'Полпути', description: 'Пройден уровень 5', icon: '⭐' },
  { id: 'level_12_done', title: 'Мастер Морзе', description: 'Пройден финальный уровень', icon: '🏆' },
  { id: 'all_vowels', title: 'Гласные', description: 'Освоены все гласные', icon: '🅰️' },
  { id: 'alphabet_master', title: 'Алфавит', description: 'Освоены все буквы', icon: '📡' },
  { id: 'perfect_level', title: 'Идеально', description: '3 звезды на уровне', icon: '💎' },
  { id: 'writer', title: 'Оператор', description: '50 вводов в режиме «Пиши»', icon: '✍️' },
  { id: 'listener', title: 'Радист', description: '50 угадываний «Слушай»', icon: '👂' },
  { id: 'comeback', title: 'Возвращение', description: 'Играл 3 дня подряд', icon: '📅' },
  { id: 'xp_100', title: '100 XP', description: 'Набрал 100 опыта', icon: '✨' },
  { id: 'xp_500', title: '500 XP', description: 'Набрал 500 опыта', icon: '🌟' },
  { id: 'no_hints', title: 'Без подсказок', description: 'Уровень без подсказок', icon: '🧠' },
  { id: 'tutorial_done', title: 'Ученик', description: 'Прошёл обучение', icon: '📖' },
]

const VOWELS = ['А', 'Е', 'И', 'О', 'У', 'Ы', 'Э', 'Ю', 'Я']

export function checkAchievements(save: SaveData, context?: {
  justCompletedLevel?: string
  stars?: StarRating
  hintsUsed?: number
}): { save: SaveData; unlocked: string[] } {
  const unlocked: string[] = []
  const grant = (id: string) => {
    if (!save.achievements.includes(id)) {
      save.achievements.push(id)
      save.achievementDates[id] = new Date().toISOString()
      unlocked.push(id)
    }
  }

  if (save.stats.totalCorrect >= 1) grant('first_letter')
  if (save.stats.bestStreak >= 5) grant('streak_5')
  if (save.levels['1']?.completed) grant('level_1_done')
  if (save.levels['5']?.completed) grant('level_5_done')
  if (save.levels['12']?.completed) grant('level_12_done')
  if (save.xp >= 100) grant('xp_100')
  if (save.xp >= 500) grant('xp_500')
  if (save.stats.listenCorrect >= 50) grant('listener')
  if (save.stats.writeCorrect >= 50) grant('writer')
  if (save.streakDays >= 3) grant('comeback')
  if (save.tutorialDone) grant('tutorial_done')

  const vowelsMastered = VOWELS.every((v) => save.letters[v]?.mastered)
  if (vowelsMastered) grant('all_vowels')

  const allMastered = ALL_LETTERS.every((l) => save.letters[l]?.mastered)
  if (allMastered) grant('alphabet_master')

  if (context?.stars === 3) grant('perfect_level')
  if (context?.justCompletedLevel && context.hintsUsed === 0) grant('no_hints')

  return { save, unlocked }
}

export function getAchievement(id: string): AchievementDef | undefined {
  return ACHIEVEMENTS.find((a) => a.id === id)
}
