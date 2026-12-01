import { useCallback, useEffect, useState } from "react";
import { getRuns } from "../api/mockRuns";
import type { Run } from "../types";

type LoadState = {
    status: "loading" | "success" | "error";
    runs: Run[];
};

export function useRuns() {
    const [state, setState] = useState<LoadState>({ status: "loading", runs: [] });

    const reload = useCallback(async () => {
        setState({ status: "loading", runs: [] });
        try {
            const runs = await getRuns();
            setState({ status: "success", runs });
        } catch {
            setState({ status: "error", runs: [] });
        }
    }, []);

    useEffect(() => {
        void reload();
    }, [reload]);

    return { ...state, reload };
}