import type { Run } from "../types";
import { StatusBadge } from "./StatusBadge";
import { formatDate, formatDuration } from "../utils/format";

type RunsListProps = {
    runs: Run[];
    onSelect: (run: Run) => void;
};

export function RunsList({ runs, onSelect }: RunsListProps) {
    return (
        <div className="table-wrap">
            <table className="runs-table">
                <thead>
                    <tr>
                        <th>Название</th>
                        <th>Репозиторий</th>
                        <th>Ветка</th>
                        <th>Статус</th>
                        <th>Создан</th>
                        <th>Длительность</th>
                    </tr>
                </thead>
                <tbody>
                    {runs.map((run) => (
                        <tr
                            key={run.id}
                            onClick={() => onSelect(run)}
                            className="runs-table__row"
                            tabIndex={0}
                            role="button"
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") onSelect(run);
                            }}
                        >
                            <td>{run.name}</td>
                            <td>{run.repository}</td>
                            <td>{run.branch}</td>
                            <td><StatusBadge status={run.status} /></td>
                            <td>{formatDate(run.createdAt)}</td>
                            <td>{formatDuration(run.durationSeconds)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}