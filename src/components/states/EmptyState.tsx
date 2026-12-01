type EmptyStateProps = { onReset: () => void };

export function EmptyState({ onReset }: EmptyStateProps) {
    return (
        <div className="state-box">
            <h3>Ничего не найдено</h3>
            <p>Попробуй изменить поиск или сбросить фильтры.</p>
            <button type="button" className="btn" onClick={onReset}>
                Сбросить поиск и фильтры
            </button>
        </div>
    );
}