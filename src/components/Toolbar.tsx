import type { RunStatus } from "../types";

type ToolbarProps = {
    search: string;
    onSearchChange: (value: string) => void;
    selectedStatuses: RunStatus[];
    onToggleStatus: (status: RunStatus) => void;
};

const STATUSES: RunStatus[] = ["queued", "running", "succeeded", "failed"];

const STATUS_LABELS: Record<RunStatus, string> = {
    queued: "Queued",
    running: "Running",
    succeeded: "Succeeded",
    failed: "Failed",
};

export function Toolbar({
    search,
    onSearchChange,
    selectedStatuses,
    onToggleStatus,
}: ToolbarProps) {
    return (
        <div className="toolbar">
            <input
                type="text"
                className="toolbar__search"
                placeholder="Поиск по названию или репозиторию…"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Поиск запусков"
            />
            <div className="toolbar__filters" role="group" aria-label="Фильтр по статусу">
                {STATUSES.map((status) => (
                    <button
                        key={status}
                        type="button"
                        className={`chip ${selectedStatuses.includes(status) ? "chip--active" : ""}`}
                        onClick={() => onToggleStatus(status)}
                        aria-pressed={selectedStatuses.includes(status)}
                    >
                        {STATUS_LABELS[status]}
                    </button>
                ))}
            </div>
        </div>
    );
}