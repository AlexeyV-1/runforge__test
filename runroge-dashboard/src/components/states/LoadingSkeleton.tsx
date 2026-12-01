export function LoadingSkeleton() {
    return (
        <div className="skeleton" aria-label="Загрузка">
            {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="skeleton__row" />
            ))}
        </div>
    );
}