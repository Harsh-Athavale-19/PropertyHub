// Shown at the top of every dashboard page for the public demo user only.
export default function DemoBanner() {
  return (
    <div
      role="status"
      style={{
        background: "#142438",
        color: "#F7F6F2",
        borderLeft: "4px solid #C5A46D",
        borderRadius: 8,
        padding: "12px 16px",
        marginBottom: 20,
        fontSize: 14,
        lineHeight: 1.5,
      }}
    >
      <strong style={{ color: "#C5A46D" }}>Demo mode (read-only).</strong>{" "}
      You can explore every page, form and list in this admin panel. Saving,
      deleting and uploading are disabled for demo visitors.
    </div>
  );
}
