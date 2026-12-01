import type { RunStatus } from "../types";

const STATUS_CONFIG: Record<RunStatus, { label: string; className: string }> = {
    queued: { label: "Ожидает запуска", className: "badge--queued" },
    running: { label: "Выполняется", className: "badge--running" },
    succeeded: { label: "Успешно завершён", className: "badge--succeeded" },
    failed: { label: "Завершён с ошибкой", className: "badge--failed" },
};

export function StatusBadge({ status }: { status: RunStatus }) {
    const { label, className } = STATUS_CONFIG[status];
    return <span className={`badge ${className}`}>{label}</span>;
}