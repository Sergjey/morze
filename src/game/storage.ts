import type { SaveData, SpeedSetting } from './types'

const STORAGE_KEY = 'morze_save_v1'

function defaultSave(): SaveData {
  return {
    version: 1,
    xp: 0,
    levels: {},
    letters: {},
    achievements: [],
    achievementDates: {},
    settings: { speed: 'normal', sound: true },
    lastPlayed: '',
    streakDays: 0,
    stats: {
      listenCorrect: 0,
      writeCorrect: 0,
      hintsUsed: 0,
      totalCorrect: 0,
      currentStreak: 0,
      bestStreak: 0,
    },
    tutorialDone: false,
  }
}

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultSave()
    const data = JSON.parse(raw) as SaveData
    if (data.version !== 1) return defaultSave()
    return { ...defaultSave(), ...data, settings: { ...defaultSave().settings, ...data.settings } }
  } catch {
    return defaultSave()
  }
}

export function saveGame(data: SaveData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function resetSave(): void {
  localStorage.removeItem(STORAGE_KEY)
}

export function updateStreak(save: SaveData): SaveData {
  const today = new Date().toISOString().slice(0, 10)
  if (save.lastPlayed === today) return save

  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yStr = yesterday.toISOString().slice(0, 10)

  const streakDays = save.lastPlayed === yStr ? save.streakDays + 1 : 1
  return { ...save, lastPlayed: today, streakDays }
}

export function setSpeed(save: SaveData, speed: SpeedSetting): SaveData {
  return { ...save, settings: { ...save.settings, speed } }
}

export function setSound(save: SaveData, sound: boolean): SaveData {
  return { ...save, settings: { ...save.settings, sound } }
}
