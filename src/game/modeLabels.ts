export function getModeLabel(mode: string): string {
  const labels: Record<string, string> = {
    listen: 'Слушай',
    see: 'Смотри',
    write: 'Пиши',
    repeat: 'Повтори',
    word: 'Слово',
  }
  return labels[mode] ?? mode
}
