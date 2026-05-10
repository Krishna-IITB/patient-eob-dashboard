// Centralized API client. Keeps fetch logic out of components and makes it
// easy to swap the transport (e.g. add auth headers, retry, or React Query) later.

const BASE = "/api";

async function request(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export const api = {
  listPatients: () => request("/patients"),
  getPatient: (id) => request(`/patients/${id}`),
  getEOB: (patientId, eobId) => request(`/patients/${patientId}/eobs/${eobId}`),
};
