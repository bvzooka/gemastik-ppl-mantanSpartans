import { Link } from 'react-router-dom';
import DashboardNavbar from '../components/DashboardNavbar';

export default function ComingSoonPage({ title }) {
  return (
    <div className="min-h-screen bg-canvas">
      <DashboardNavbar />
      <div className="max-w-6xl mx-auto px-8 py-24 text-center">
        <div className="inline-flex items-center justify-center size-16 rounded-2xl bg-primary-soft text-primary text-2xl mb-6">
          🚧
        </div>
        <h1 className="text-2xl font-bold text-ink">{title}</h1>
        <p className="text-body mt-3">
          Halaman ini belum diimplementasikan di prototype ini (bagian dari 50% berikutnya).
        </p>
        <Link to="/dashboard" className="text-primary font-semibold text-sm mt-6 inline-block">
          ← Kembali ke Dashboard
        </Link>
      </div>
    </div>
  );
}
