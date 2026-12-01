import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { getRuns } from "./api/mockRuns";
import type { Run } from "./types";
import "@testing-library/jest-dom/vitest";

vi.mock("./api/mockRuns");

const mockRuns: Run[] = [
    {
        id: "1",
        name: "Auth refactor",
        repository: "web-platform",
        branch: "feat/auth",
        status: "running",
        createdAt: "2025-06-10T10:00:00Z",
        logs: [],
    },
    {
        id: "2",
        name: "Deploy to production",
        repository: "core-engine",
        branch: "release/v2.1",
        status: "failed",
        createdAt: "2025-06-09T18:45:00Z",
        logs: [],
    },
];

describe("App", () => {
    beforeEach(() => {
        vi.mocked(getRuns).mockResolvedValue(mockRuns);
    });

    it("фильтрует список по статусу", async () => {
        render(<App />);
        await screen.findByText("Auth refactor");

        await userEvent.click(screen.getByRole("button", { name: "Failed" }));

        expect(screen.getByText("Deploy to production")).toBeInTheDocument();
        expect(screen.queryByText("Auth refactor")).not.toBeInTheDocument();
    });

    it("ищет по названию запуска", async () => {
        render(<App />);
        await screen.findByText("Auth refactor");

        await userEvent.type(screen.getByRole("textbox"), "auth");

        expect(screen.getByText("Auth refactor")).toBeInTheDocument();
        expect(screen.queryByText("Deploy to production")).not.toBeInTheDocument();
    });

    it("открывает детали запуска по клику на строку", async () => {
        render(<App />);
        const row = await screen.findByText("Auth refactor");

        await userEvent.click(row);

        const dialog = screen.getByRole("dialog");
        expect(within(dialog).getByText(/feat\/auth/)).toBeInTheDocument();
    });
});