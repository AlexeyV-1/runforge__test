# Runforge Dashboard — Runs

Тестовое задание: дашборд запусков AI-агентов.


## Деплой
```bash
 https://tiny-sorbet-8b7009.netlify.app
 ```

## Стек
- React + TypeScript
- Vite
- Vitest + React Testing Library (тесты)

## Установка
```bash
npm install
```

## Запуск проекта
```bash
npm run dev
```

## Запуск тестов
```bash
npm run test
```
## Структура
```bash
src/types.ts — типы Run и RunStatus (модель данных из задания)
src/api/mockRuns.ts — mock-сервис: возвращает Promise с набором из 6 запусков (все 4 статуса), с задержкой для демонстрации загрузки
src/hooks/useRuns.ts — загрузка данных и состояния loading / error / success, кнопка «Повторить»
src/components/Toolbar.tsx — поиск по названию и репозиторию + фильтры по статусу
src/components/RunsList.tsx — таблица запусков, клик по строке открывает детали
src/components/RunDetailsModal.tsx — модальное окно с деталями, логами и результатом
src/components/StatusBadge.tsx — бейдж статуса (цвет + текстовая подпись)
src/components/states/ — LoadingSkeleton, EmptyState («сбросить фильтры»), ErrorState («Повторить»)
src/utils/format.ts — форматирование дат и длительности
src/App.tsx — сборка страницы: объединение поиска и фильтров, выбор запуска
src/App.test.tsx — тесты: фильтрация по статусу, поиск, открытие деталей
```