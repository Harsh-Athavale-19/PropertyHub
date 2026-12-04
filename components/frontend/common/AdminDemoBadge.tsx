// Floating "Admin Demo" pill, visible on every public page so a recruiter
// notices the read-only admin dashboard demo at first glance.
export default function AdminDemoBadge() {
  return (
    <>
      <style>{`
        .admin-demo-badge {
          position: fixed;
          left: 20px;
          bottom: 20px;
          z-index: 1040;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 11px 20px 11px 16px;
          border-radius: 999px;
          background: #C5A46D;
          color: #142438;
          font-weight: 600;
          font-size: 14px;
          line-height: 1;
          text-decoration: none;
          border: 2px solid #142438;
          box-shadow: 0 8px 24px rgba(20, 36, 56, 0.35);
          transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
        }
        .admin-demo-badge:hover {
          background: #142438;
          color: #C5A46D;
          border-color: #C5A46D;
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(20, 36, 56, 0.45);
        }
        .admin-demo-badge .admin-demo-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #142438;
          animation: adminDemoPulse 1.8s infinite;
        }
        .admin-demo-badge:hover .admin-demo-dot { background: #C5A46D; }
        @keyframes adminDemoPulse {
          0%   { box-shadow: 0 0 0 0 rgba(20, 36, 56, .55); }
          70%  { box-shadow: 0 0 0 10px rgba(20, 36, 56, 0); }
          100% { box-shadow: 0 0 0 0 rgba(20, 36, 56, 0); }
        }
        @media (max-width: 575px) {
          .admin-demo-badge { left: 12px; bottom: 12px; padding: 10px 16px 10px 13px; font-size: 13px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .admin-demo-badge .admin-demo-dot { animation: none; }
        }
      `}</style>
      <a
        href="/login"
        className="admin-demo-badge"
        aria-label="View the read-only admin dashboard demo"
      >
        <span className="admin-demo-dot" aria-hidden="true"></span>
        View Admin Demo
      </a>
    </>
  );
}
