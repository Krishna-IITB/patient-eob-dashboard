import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";
import StatusBadge from "../components/StatusBadge.jsx";
import AsyncBoundary from "../components/AsyncBoundary.jsx";
import { formatCurrency, formatDate } from "../utils/format.js";

export default function PatientDetail() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .getPatient(id)
      .then(setPatient)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <section className="page">
      <Link to="/" className="back-link">
        ← Back to patients
      </Link>

      <AsyncBoundary loading={loading} error={error}>
        {patient && (
          <>
            <header className="page-header">
              <h1>{patient.name}</h1>
              <StatusBadge status={patient.status} />
            </header>

            <PatientInfo patient={patient} />
            <BenefitsSummary benefits={patient.benefits} />
            <EOBList patientId={patient.id} eobs={patient.eobs} />
          </>
        )}
      </AsyncBoundary>
    </section>
  );
}

function PatientInfo({ patient }) {
  return (
    <div className="card section">
      <h2 className="section-title">Patient Info</h2>
      <dl className="kv-grid">
        <div>
          <dt>Name</dt>
          <dd>{patient.name}</dd>
        </div>
        <div>
          <dt>Date of Birth</dt>
          <dd>{formatDate(patient.dob)}</dd>
        </div>
        <div>
          <dt>Insurance Payer</dt>
          <dd>{patient.payer}</dd>
        </div>
      </dl>
    </div>
  );
}

function BenefitsSummary({ benefits }) {
  const used = benefits.annualMax - benefits.remainingMax;
  const pct = benefits.annualMax > 0 ? (used / benefits.annualMax) * 100 : 0;

  return (
    <div className="card section">
      <h2 className="section-title">Benefits Summary</h2>

      <div className="benefits-top">
        <Metric label="Annual Max" value={formatCurrency(benefits.annualMax)} />
        <Metric label="Remaining Max" value={formatCurrency(benefits.remainingMax)} />
        <Metric label="Deductible" value={formatCurrency(benefits.deductible)} />
        <Metric
          label="Deductible Remaining"
          value={formatCurrency(benefits.deductibleRemaining)}
        />
      </div>

      <div className="progress">
        <div className="progress-meta">
          <span>Annual max usage</span>
          <span className="muted">
            {formatCurrency(used)} used of {formatCurrency(benefits.annualMax)}
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-bar" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <h3 className="subsection-title">Coverage</h3>
      <dl className="kv-grid kv-grid--4">
        <div>
          <dt>Preventive</dt>
          <dd>{benefits.preventive}</dd>
        </div>
        <div>
          <dt>Basic</dt>
          <dd>{benefits.basic}</dd>
        </div>
        <div>
          <dt>Major</dt>
          <dd>{benefits.major}</dd>
        </div>
        <div>
          <dt>Ortho</dt>
          <dd>{benefits.ortho}</dd>
        </div>
      </dl>
    </div>
  );
}

function EOBList({ patientId, eobs }) {
  const navigate = useNavigate();

  if (!eobs?.length) {
    return (
      <div className="card section">
        <h2 className="section-title">Explanation of Benefits</h2>
        <p className="muted">No EOBs on file.</p>
      </div>
    );
  }

  return (
    <div className="card section">
      <h2 className="section-title">Explanation of Benefits</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Procedure</th>
            <th>Billed</th>
            <th>Allowed</th>
            <th>Insurance Paid</th>
            <th>Patient Resp.</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {eobs.map((eob) => (
            <tr
              key={eob.id}
              className="row-link"
              onClick={() => navigate(`/patients/${patientId}/eobs/${eob.id}`)}
            >
              <td>{formatDate(eob.date)}</td>
              <td>
                <Link
                  to={`/patients/${patientId}/eobs/${eob.id}`}
                  className="row-anchor"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="code">{eob.code}</span>
                  <span> · {eob.procedure}</span>
                </Link>
              </td>
              <td>{formatCurrency(eob.billed)}</td>
              <td>{formatCurrency(eob.allowed)}</td>
              <td>{formatCurrency(eob.paid)}</td>
              <td>{formatCurrency(eob.patient)}</td>
              <td>
                <StatusBadge status={eob.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
    </div>
  );
}
