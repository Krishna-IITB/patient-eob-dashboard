import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api.js";
import StatusBadge from "../components/StatusBadge.jsx";
import AsyncBoundary from "../components/AsyncBoundary.jsx";
import { formatDate } from "../utils/format.js";

export default function PatientList() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .listPatients()
      .then(setPatients)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="page">
      <header className="page-header">
        <h1>Patients</h1>
        <p className="muted">
          {patients.length} {patients.length === 1 ? "patient" : "patients"} on file
        </p>
      </header>

      <AsyncBoundary loading={loading} error={error}>
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Date of Birth</th>
                <th>Insurance Payer</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p) => (
                <tr
                  key={p.id}
                  className="row-link"
                  onClick={() => navigate(`/patients/${p.id}`)}
                >
                  <td>
                    <Link
                      to={`/patients/${p.id}`}
                      className="row-anchor"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {p.name}
                    </Link>
                  </td>
                  <td>{formatDate(p.dob)}</td>
                  <td>{p.payer}</td>
                  <td>
                    <StatusBadge status={p.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AsyncBoundary>
    </section>
  );
}
