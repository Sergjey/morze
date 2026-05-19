export type RoundMode = 'listen' | 'see' | 'write' | 'repeat' | 'word'

export interface LevelConfig {
  id: string
  title: string
  description: string
  letters: string[]
  modes: RoundMode[]
  roundsCount: number
  passScore: number
  xpReward: number
  unlockAfter?: string
}

export interface Round {
  mode: RoundMode
  letter?: string
  word?: string
  morse?: string
  options?: string[]
}

export type StarRating = 0 | 1 | 2 | 3

export interface LevelProgress {
  stars: StarRating
  bestScore: number
  completed: boolean
}

export interface LetterStats {
  correct: number
  wrong: number
  mastered: boolean
}

export type SpeedSetting = 'slow' | 'normal' | 'fast'

export interface SaveData {
  version: 1
  xp: number
  levels: Record<string, LevelProgress>
  letters: Record<string, LetterStats>
  achievements: string[]
  achievementDates: Record<string, string>
  settings: { speed: SpeedSetting; sound: boolean }
  lastPlayed: string
  streakDays: number
  stats: {
    listenCorrect: number
    writeCorrect: number
    hintsUsed: number
    totalCorrect: number
    currentStreak: number
    bestStreak: number
  }
  tutorialDone: boolean
}

export type Screen =
  | 'home'
  | 'map'
  | 'play'
  | 'result'
  | 'achievements'
  | 'settings'
  | 'tutorial'

export interface AchievementDef {
  id: string
  title: string
  description: string
  icon: string
}

export interface GameSession {
  levelId: string
  rounds: Round[]
  currentIndex: number
  score: number
  correct: number
  hintsUsed: number
  streak: number
  maxStreak: number
}
