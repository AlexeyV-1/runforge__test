import type { Run } from "../types";

const MOCK_RUNS: Run[] = [
    {
        id: "run-001",
        name: "Auth refactor",
        repository: "web-platform",
        branch: "feat/auth-refactor",
        status: "running",
        createdAt: "2025-06-10T10:00:00Z",
        durationSeconds: 128,
        logs: ["[10:00:01] Запуск агента", "[10:01:20] Рефакторинг модуля auth", "[10:02:05] Прогон смоук-тестов"],
    },
    {
        id: "run-002",
        name: "Fix checkout tests",
        repository: "payments",
        branch: "fix/checkout-flaky",
        status: "succeeded",
        createdAt: "2025-06-10T09:30:00Z",
        durationSeconds: 240,
        logs: ["[09:30:02] Сборка начата", "[09:32:40] 128 тестов пройдено", "[09:34:00] Готово"],
        result: "Все проверки пройдены",
    },
    {
        id: "run-003",
        name: "Update dependencies",
        repository: "api-service",
        branch: "chore/deps-update",
        status: "queued",
        createdAt: "2025-06-10T11:15:00Z",
        logs: ["[11:15:00] Задача в очереди, ожидание воркера"],
    },
    {
        id: "run-004",
        name: "Deploy to production",
        repository: "core-engine",
        branch: "release/v2.1",
        status: "failed",
        createdAt: "2025-06-09T18:45:00Z",
        durationSeconds: 75,
        logs: ["[18:45:01] Сборка образа", "[18:46:10] Ошибка: нехватка памяти на ноде", "[18:46:16] Откат"],
        result: "Деплой прерван: нехватка памяти",
    },
    {
        id: "run-005",
        name: "Data migration",
        repository: "db-layer",
        branch: "migrate/users-table",
        status: "succeeded",
        createdAt: "2025-06-09T14:00:00Z",
        durationSeconds: 540,
        logs: ["[14:00:00] Подключение к БД", "[14:08:50] Миграция завершена"],
        result: "Перенесено 12 000 записей",
    },
    {
        id: "run-006",
        name: "Lint and format",
        repository: "ui-kit",
        branch: "chore/format",
        status: "queued",
        createdAt: "2025-06-10T11:20:00Z",
        logs: ["[11:20:00] Задача в очереди"],
    },
];

export function getRuns(shouldFail = false): Promise<Run[]> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject(new Error("Не удалось загрузить запуски"));
            } else {
                resolve(MOCK_RUNS);
            }
        }, 1500);
    });
}