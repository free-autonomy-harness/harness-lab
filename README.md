# harness-lab

Минимальное React-приложение на Vite и TypeScript. Это исходный каркас для экспериментов `harness-lab`; задачи и надзор находятся в `harness-core` (target: `lab`).

## Локальный запуск

Требуется Node.js из диапазона `^22.12.0 || ^24.0.0 || >=26.0.0` и npm.

```sh
npm ci
npm run dev
```

Vite выводит локальный адрес dev-сервера. В конфигурации задан GitHub Pages base path `/harness-lab/`.

## Проверка перед отправкой

```sh
npm ci
npm run typecheck
npm test
npm run test:coverage
npm run build
```

- `typecheck` строго проверяет исходники, конфигурацию и тесты через TypeScript без генерации файлов.
- `test` запускает unit-тесты Vitest: логику сводки проверок и серверный рендер приложения.
- `test:coverage` дополнительно собирает V8 coverage через `@vitest/coverage-v8`.
- `build` повторяет typecheck и создает production-сборку в `dist`.

Production-версию можно проверить локально:

```sh
npm run preview
```

Откройте `http://localhost:4173/harness-lab/`. Сборка использует относительные к этому base path URL ассетов и не загружает исходный `src/main.tsx` в браузер.

После scaffold production-версия будет доступна по адресу <https://free-autonomy-harness.github.io/harness-lab/>.
