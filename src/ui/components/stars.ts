import type { StarRating } from '../../game/types'

export function renderStars(count: StarRating, max = 3): string {
  let html = '<div class="stars">'
  for (let i = 1; i <= max; i++) {
    html += `<span class="${i <= count ? 'star-filled' : 'star-empty'}">★</span>`
  }
  html += '</div>'
  return html
}
