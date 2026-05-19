import { checkAchievements } from './game/achievements'
import { getLevel } from './game/levels'
import { finishLevel, isLevelUnlocked, recordLetterResult } from './game/progress'
import { generateRounds } from './game/rounds'
import { loadSave, resetSave, saveGame, setSound, setSpeed, updateStreak } from './game/storage'
import type { GameSession, Round, SaveData, Screen, StarRating } from './game/types'
import { playLetter, playWord, resumeAudio } from './morse/player'
import { renderHome } from './ui/screens/home'
import { renderMap } from './ui/screens/map'
import { renderPlay } from './ui/screens/play'
import { renderResult } from './ui/screens/result'
import { renderAchievements } from './ui/screens/achievements'
import { renderSettings } from './ui/screens/settings'
import { renderTutorial } from './ui/screens/tutorial'
import { showAchievementToast, showConfetti, showToast } from './ui/components/toast'

export class App {
  save: SaveData = loadSave()
  screen: Screen = 'home'
  session: GameSession | null = null
  lastResult: { stars: StarRating; scorePercent: number; xpGain: number } | null = null
  private appEl: HTMLElement

  constructor() {
    this.appEl = document.getElementById('app')!
    this.save = updateStreak(this.save)
    saveGame(this.save)

    if (!this.save.tutorialDone) {
      this.screen = 'tutorial'
    }
    this.render()
  }

  navigate(screen: Screen) {
    this.screen = screen
    this.render()
  }

  startLevel(levelId: string) {
    const level = getLevel(levelId)
    if (!level || !isLevelUnlocked(this.save, levelId)) return
    resumeAudio()
    this.session = {
      levelId,
      rounds: generateRounds(level),
      currentIndex: 0,
      score: 0,
      correct: 0,
      hintsUsed: 0,
      streak: 0,
      maxStreak: 0,
    }
    this.screen = 'play'
    this.render()
  }

  getCurrentRound(): Round | null {
    if (!this.session) return null
    return this.session.rounds[this.session.currentIndex] ?? null
  }

  async playCurrentSound() {
    const round = this.getCurrentRound()
    if (!round || !this.save.settings.sound) return
    resumeAudio()
    if (round.word) {
      await playWord(round.word, this.save.settings.speed)
    } else if (round.letter) {
      await playLetter(round.letter, this.save.settings.speed)
    }
  }

  useHint() {
    if (!this.session) return
    const round = this.getCurrentRound()
    if (!round) return
    this.session.hintsUsed++
    this.save.stats.hintsUsed++
    if (round.morse) {
      const first = round.morse.split(' ')[0] ?? round.morse[0]
      showToast(`Подсказка: начинается с «${first}»`)
    }
    void this.playCurrentSound()
    saveGame(this.save)
  }

  answerCorrect(round: Round) {
    if (!this.session) return
    this.session.correct++
    this.session.streak++
    this.session.maxStreak = Math.max(this.session.maxStreak, this.session.streak)
    this.save.stats.totalCorrect++
    this.save.stats.currentStreak = this.session.streak
    this.save.stats.bestStreak = Math.max(this.save.stats.bestStreak, this.session.streak)

    if (round.mode === 'listen' || round.mode === 'see' || round.mode === 'repeat') {
      this.save.stats.listenCorrect++
    }
    if (round.mode === 'write') {
      this.save.stats.writeCorrect++
    }

    if (round.letter) {
      this.save = recordLetterResult(this.save, round.letter, true)
    } else if (round.word) {
      for (const ch of round.word) {
        this.save = recordLetterResult(this.save, ch, true)
      }
    }

    const { save, unlocked } = checkAchievements(this.save)
    this.save = save
    if (unlocked.length) showAchievementToast(unlocked)
    saveGame(this.save)
  }

  answerWrong(round: Round) {
    if (!this.session) return
    this.session.streak = 0
    this.save.stats.currentStreak = 0
    if (round.letter) {
      this.save = recordLetterResult(this.save, round.letter, false)
    }
    saveGame(this.save)
  }

  nextRound() {
    if (!this.session) return
    this.session.currentIndex++
    if (this.session.currentIndex >= this.session.rounds.length) {
      this.finishSession()
    } else {
      this.render()
    }
  }

  finishSession() {
    if (!this.session) return
    const level = getLevel(this.session.levelId)!
    const prevXp = this.save.xp
    const { save, stars, scorePercent } = finishLevel(
      this.save,
      this.session,
      level.passScore,
      level.xpReward,
    )
    this.save = save
    const { save: s2, unlocked } = checkAchievements(this.save, {
      justCompletedLevel: this.session.levelId,
      stars,
      hintsUsed: this.session.hintsUsed,
    })
    this.save = s2
    if (unlocked.length) showAchievementToast(unlocked)
    saveGame(this.save)

    const xpGain = this.save.xp - prevXp
    this.lastResult = { stars, scorePercent, xpGain }
    if (stars === 3) showConfetti()
    this.screen = 'result'
    this.render()
  }

  completeTutorial() {
    this.save.tutorialDone = true
    const { save, unlocked } = checkAchievements(this.save)
    this.save = save
    if (unlocked.length) showAchievementToast(unlocked)
    saveGame(this.save)
    this.navigate('home')
  }

  updateSettings(speed?: SaveData['settings']['speed'], sound?: boolean) {
    if (speed) this.save = setSpeed(this.save, speed)
    if (sound !== undefined) this.save = setSound(this.save, sound)
    saveGame(this.save)
    this.render()
  }

  resetProgress() {
    resetSave()
    this.save = loadSave()
    this.session = null
    this.navigate('home')
    showToast('Прогресс сброшен')
  }

  render() {
    this.appEl.innerHTML = ''
    const wrap = document.createElement('div')
    wrap.className = 'screen'

    switch (this.screen) {
      case 'home':
        renderHome(wrap, this)
        break
      case 'map':
        renderMap(wrap, this)
        break
      case 'play':
        renderPlay(wrap, this)
        break
      case 'result':
        renderResult(wrap, this)
        break
      case 'achievements':
        renderAchievements(wrap, this)
        break
      case 'settings':
        renderSettings(wrap, this)
        break
      case 'tutorial':
        renderTutorial(wrap, this)
        break
    }

    this.appEl.appendChild(wrap)
  }
}
