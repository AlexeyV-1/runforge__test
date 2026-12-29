# Runforge Dashboard — Runs

Тестовое задание: дашборд запусков AI-агентов (junior frontend).

Страница **Runs** позволяет просматривать запуски AI-агентов, искать их по названию и репозиторию, фильтровать по статусу и открывать подробности конкретного запуска: логи и результат. Данные приходят от локального mock-сервиса.

## Демо

https://tiny-sorbet-8b7099.netlify.app

## Стек

- React + TypeScript
- Vite
- Vitest + React Testing Library (тесты)
- oxlint

## Функциональность

- Список запусков с поиском по названию и репозиторию
- Фильтры по статусу: queued, running, succeeded, failed
- Клик по строке таблицы открывает модальное окно с деталями запуска, логами и результатом
- Состояния: загрузка (skeleton), пустой результат (с кнопкой «Сбросить фильтры»), ошибка (с кнопкой «Повторить»)

## Установка

```bash
npm install
```

## Запуск проекта

```bash
npm run dev
```

## Сборка и предпросмотр

```bash
npm run build
npm run preview
```

## Запуск тестов

```bash
npm run test
```

Тесты покрывают основные сценарии из задания: фильтрацию по статусу, поиск и открытие деталей запуска.

## Линт

```bash
npm run lint
```

## Структура проекта

```
src/types.ts                     — типы Run и RunStatus (модель данных из задания)
src/api/mockRuns.ts              — mock-сервис: Promise с набором из 6 запусков (все 4 статуса), с задержкой
src/hooks/useRuns.ts             — загрузка данных и состояния loading / error / success, кнопка «Повторить»
src/components/Toolbar.tsx       — поиск по названию и репозиторию + фильтры по статусу
src/components/RunsList.tsx      — таблица запусков, клик по строке открывает детали
src/components/RunDetailsModal.tsx — модальное окно с деталями, логами и результатом
src/components/StatusBadge.tsx   — бейдж статуса (цвет + текстовая подпись)
src/components/states/           — LoadingSkeleton, EmptyState («Сбросить фильтры»), ErrorState («Повторить»)
src/utils/format.ts              — форматирование дат и длительности
src/App.tsx                      — сборка страницы: объединение поиска и фильтров, выбор запуска
src/App.test.tsx                 — тесты: фильтрация по статусу, поиск, открытие деталей
```

## Модель данных

```ts
type RunStatus = "queued" | "running" | "succeeded" | "failed";

type Run = {
  id: string;
  name: string;
  repository: string;
  branch: string;
  status: RunStatus;
  createdAt: string;
  durationSeconds?: number;
  logs: string[];
  result?: string;
};
```

## Mock-сервис

Вместо реального backend используется `src/api/mockRuns.ts`: функция возвращает `Promise` с массивом из 6 запусков (представлены все четыре статуса) с искусственной задержкой, чтобы состояние загрузки было видно. Подключение настоящего API сведётся к замене этой функции — интерфейс данных останется прежним.
