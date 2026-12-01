import type { Run } from "../types";
import { StatusBadge } from "./StatusBadge";
import { formatDate, formatDuration } from "../utils/format";

type RunDetailsModalProps = {
    run: Run;
    onClose: () => void;
};

export function RunDetailsModal({ run, onClose }: RunDetailsModalProps) {
    return (
        <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={`Детали запуска ${run.name}`}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal__header">
                    <h2>{run.name}</h2>
                    <button type="button" className="modal__close" onClick={onClose} aria-label="Закрыть">
                        ✕
                    </button>
                </div>
                <div className="modal__meta">
                    <StatusBadge status={run.status} />
                    <span>{run.repository} · {run.branch}</span>
                </div>
                <p>Создан: {formatDate(run.createdAt)} · Длительность: {formatDuration(run.durationSeconds)}</p>
                {run.result && <p><strong>Результат:</strong> {run.result}</p>}
                <h3>Логи</h3>
                <pre className="modal__logs">
                    {run.logs.length > 0 ? run.logs.join("\n") : "Логи отсутствуют"}
                </pre>
            </div>
        </div>
    );
}