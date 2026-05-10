import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api.js";
import StatusBadge from "../components/StatusBadge.jsx";
import AsyncBoundary from "../components/AsyncBoundary.jsx";
import { formatCurrency, formatDate } from "../utils/format.js";

export default function EOBAnalysis() {
  const { id, eobId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .getEOB(id, eobId)
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id, eobId]);

  return (
    <section className="page">
      <Link to={`/patients/${id}`} className="back-link">
        ← Back to patient
      </Link>

      <AsyncBoundary loading={loading} error={error}>
        {data && (
          <>
            <header className="page-header">
              <div>
                <p className="muted small">
                  EOB Analysis · {data.patient.name}
                </p>
                <h1>
                  <span className="code">{data.eob.code}</span> {data.eob.procedure}
                </h1>
              </div>
              <StatusBadge status={data.eob.status} />
            </header>

            <div className="card section">
              <h2 className="section-title">Procedure</h2>
              <dl className="kv-grid">
                <div>
                  <dt>Date of Service</dt>
                  <dd>{formatDate(data.eob.date)}</dd>
                </div>
                <div>
                  <dt>Code</dt>
                  <dd>
                    <span className="code">{data.eob.code}</span>
                  </dd>
                </div>
                <div>
                  <dt>Description</dt>
                  <dd>{data.eob.procedure}</dd>
                </div>
              </dl>
            </div>

            <div className="card section">
              <h2 className="section-title">Financial Breakdown</h2>
              <div className="benefits-top">
                <Metric label="Billed" value={formatCurrency(data.eob.billed)} />
                <Metric label="Allowed" value={formatCurrency(data.eob.allowed)} />
                <Metric
                  label="Insurance Paid"
                  value={formatCurrency(data.eob.paid)}
                  tone="success"
                />
                <Metric
                  label="Patient Responsibility"
                  value={formatCurrency(data.eob.patient)}
                  tone="warning"
                />
              </div>
            </div>

            <div className="card section">
              <h2 className="section-title">Analysis</h2>
              <AnalysisRow
                label="Reason for payment / adjustment"
                value={data.eob.analysis.reason}
              />
              <AnalysisRow
                label="Potential issue"
                value={data.eob.analysis.issue}
                tone="warning"
              />
              <AnalysisRow
                label="Suggested next step"
                value={data.eob.analysis.suggestion}
                tone="info"
              />
            </div>
          </>
        )}
      </AsyncBoundary>
    </section>
  );
}

function Metric({ label, value, tone }) {
  return (
    <div className={`metric ${tone ? `metric--${tone}` : ""}`}>
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
    </div>
  );
}

function AnalysisRow({ label, value, tone = "neutral" }) {
  return (
    <div className={`analysis-row analysis-row--${tone}`}>
      <div className="analysis-label">{label}</div>
      <div className="analysis-value">{value}</div>
    </div>
  );
}
