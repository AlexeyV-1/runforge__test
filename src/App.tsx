import { useMemo, useState } from "react";
import { useRuns } from "./hooks/useRuns";
import { Toolbar } from "./components/Toolbar";
import { RunsList } from "./components/RunsList";
import { RunDetailsModal } from "./components/RunDetailsModal";
import { LoadingSkeleton } from "./components/states/LoadingSkeleton";
import { EmptyState } from "./components/states/EmptyState";
import { ErrorState } from "./components/states/ErrorState";
import type { Run, RunStatus } from "./types";
import "./App.css";

export default function App() {
  const { status, runs, reload } = useRuns();
  const [search, setSearch] = useState("");
  const [selectedStatuses, setSelectedStatuses] = useState<RunStatus[]>([]);
  const [selectedRun, setSelectedRun] = useState<Run | null>(null);

  const toggleStatus = (s: RunStatus) =>
    setSelectedStatuses((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );

  const resetFilters = () => {
    setSearch("");
    setSelectedStatuses([]);
  };

  const filteredRuns = useMemo(() => {
    const q = search.trim().toLowerCase();
    return runs.filter((run) => {
      const matchesSearch =
        q === "" ||
        run.name.toLowerCase().includes(q) ||
        run.repository.toLowerCase().includes(q);
      const matchesStatus =
        selectedStatuses.length === 0 || selectedStatuses.includes(run.status);
      return matchesSearch && matchesStatus;
    });
  }, [runs, search, selectedStatuses]);

  return (
    <main className="page">
      <h1 className="page__title">Runs</h1>

      <Toolbar
        search={search}
        onSearchChange={setSearch}
        selectedStatuses={selectedStatuses}
        onToggleStatus={toggleStatus}
      />

      {status === "loading" && <LoadingSkeleton />}
      {status === "error" && <ErrorState onRetry={reload} />}
      {status === "success" &&
        (filteredRuns.length === 0 ? (
          <EmptyState onReset={resetFilters} />
        ) : (
          <RunsList runs={filteredRuns} onSelect={setSelectedRun} />
        ))}

      {selectedRun && (
        <RunDetailsModal run={selectedRun} onClose={() => setSelectedRun(null)} />
      )}
    </main>
  );
}