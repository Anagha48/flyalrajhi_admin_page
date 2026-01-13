const STATUS_STYLES = {
    ACTIVE: "bg-green-100 text-green-700",
    TICKETED:"bg-green-100 text-green-700",
    200:"bg-green-100 text-green-700",
    201:"bg-green-100 text-green-700",
    CONFIRMED:"bg-green-100 text-green-700",
    PENDING: "bg-orange-100 text-orange-700",
    PNR: "bg-orange-100 text-orange-700",
    SUSPENDED: "bg-red-100 text-red-700",
    FAILED:"bg-red-100 text-red-700",
    500:"bg-red-100 text-red-700",
};

function StatusPill({ status }) {
  return (
    <span
      className={`px-2 py-1 rounded-full text-xs ${
        STATUS_STYLES[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}

export default StatusPill;
