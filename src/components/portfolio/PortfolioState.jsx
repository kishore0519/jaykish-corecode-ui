export default function PortfolioState({
  loading,
  error,
  empty = false,
  children,
  className = '',
  onRetry,
}) {
  if (loading) {
    return (
      <div className={`portfolio-state ${className}`} role="status" aria-live="polite">
        Loading portfolio data…
      </div>
    );
  }

  if (error) {
    return (
      <div className={`portfolio-state portfolio-state--error ${className}`} role="alert">
        <span>{error}</span>
        {onRetry && (
          <button className="ap-state-retry" type="button" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    );
  }

  if (empty) {
    return (
      <div className={`portfolio-state ${className}`}>
        No information is available yet.
      </div>
    );
  }

  return children ?? null;
}
