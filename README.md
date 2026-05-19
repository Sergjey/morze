# Азбука Морзе

Интерактивная веб-игра для изучения русской азбуки Морзе (8–10 лет).

**Играть:** [https://sergjey.github.io/morze/](https://sergjey.github.io/morze/)

## Возможности

- 12 уровней с постепенным усложнением
- Режимы: Слушай, Смотри, Пиши, Повтори, Слова
- Ачивки и сохранение прогресса в браузере
- Звук и анимация «лампочки»

## Запуск локально

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
```

## Обновить сайт на GitHub Pages

```bash
npm run deploy
```

Сайт публикуется из ветки `gh-pages` в репозиторий [Sergjey/morze](https://github.com/Sergjey/morze).

`base` в `vite.config.ts` настроен как `/morze/`.
