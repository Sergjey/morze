export type SpeedSetting = 'slow' | 'normal' | 'fast'

const SPEED_MULTIPLIERS: Record<SpeedSetting, number> = {
  slow: 1.6,
  normal: 1,
  fast: 0.7,
}

export interface TimingConfig {
  unit: number
  dash: number
  symbolGap: number
  letterGap: number
}

export function getTiming(speed: SpeedSetting = 'normal'): TimingConfig {
  const baseUnit = 120
  const m = SPEED_MULTIPLIERS[speed]
  const unit = Math.round(baseUnit * m)
  return {
    unit,
    dash: unit * 3,
    symbolGap: unit,
    letterGap: unit * 3,
  }
}
