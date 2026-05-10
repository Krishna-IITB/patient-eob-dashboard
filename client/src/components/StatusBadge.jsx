// Maps a status string to a semantic tone so the styling stays consistent
// everywhere a status is shown.
const TONE_BY_STATUS = {
  "EOB Available": "info",
  "Eligibility Active": "success",
  "Claim Denied": "danger",
  Processed: "info",
  Denied: "danger",
  Pending: "warning",
};

export default function StatusBadge({ status }) {
  const tone = TONE_BY_STATUS[status] || "neutral";
  return <span className={`badge badge--${tone}`}>{status}</span>;
}
