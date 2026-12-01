export function formatDate(iso: string): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export function formatDuration(seconds?: number): string {
    if (seconds === undefined || seconds === null) return "—";
    if (seconds < 60) return `${seconds} с`;
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return sec > 0 ? `${min} мин ${sec} с` : `${min} мин`;
}