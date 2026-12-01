type ErrorStateProps = { onRetry: () => void };

export function ErrorState({ onRetry }: ErrorStateProps) {
    return (
        <div className="state-box state-box--error">
            <h3>Что-то пошло не так</h3>
            <p>Не удалось загрузить список запусков.</p>
            <button type="button" className="btn" onClick={onRetry}>
                Повторить
            </button>
        </div>
    );
}