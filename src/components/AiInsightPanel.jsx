export default function AiInsightPanel({ label, loading, error, content, footer }) {
  return (
    <div className="ai-insight-panel">
      <span className="ai-insight-badge">AI</span>
      <div className="ai-insight-body">
        <h3 className="ai-insight-label">{label}</h3>
        {loading && <p className="ai-insight-loading">Generating AI insight&hellip;</p>}
        {error && <div className="alert alert-error">{error}</div>}
        {!loading && !error && content && <p className="ai-insight-content">{content}</p>}
        {footer && <p className="ai-insight-footer">{footer}</p>}
      </div>
    </div>
  );
}
