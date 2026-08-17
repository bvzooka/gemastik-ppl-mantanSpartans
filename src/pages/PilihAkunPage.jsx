import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';

const options = [
  {
    to: '/daftar/informasi-dasar',
    icon: '👤',
    iconBg: 'bg-[#EFF0FF]',
    ring: 'border-primary',
    title: 'Saya Pencari Kerja',
    desc: 'Temukan pekerjaan yang benar-benar sesuai kemampuanmu.',
    cta: 'Mulai Daftar',
    ctaColor: 'bg-primary hover:bg-primary-hover',
  },
  {
    to: '/login',
    icon: '🏢',
    iconBg: 'bg-[#D7F8E8]',
    ring: 'border-success',
    title: 'Saya Pemberi Kerja',
    desc: 'Rekrut talenta difabel dan penuhi kuota inklusivitas perusahaanmu.',
    cta: 'Mulai Daftar',
    ctaColor: 'bg-success hover:bg-success-dark',
  },
];

export default function PilihAkunPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <PublicNavbar showBack />

      <div className="text-center pt-16 pb-4 px-4">
        <h1 className="text-3xl md:text-[32px] font-extrabold text-ink tracking-tight">
          Pilih jenis akunmu
        </h1>
        <p className="text-body mt-3">
          Kamu bisa daftar sebagai pencari kerja atau pemberi kerja.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto px-4 py-10">
        {options.map((opt) => (
          <div
            key={opt.title}
            className={`bg-white border-2 ${opt.ring} rounded-[20px] p-8 shadow-sm`}
          >
            <div className={`size-[55px] rounded-[20px] ${opt.iconBg} flex items-center justify-center text-2xl mb-6`}>
              {opt.icon}
            </div>
            <h2 className="font-bold text-lg text-ink mb-2">{opt.title}</h2>
            <p className="text-body text-sm mb-6">{opt.desc}</p>
            <Link
              to={opt.to}
              className={`inline-flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-2xl transition ${opt.ctaColor}`}
            >
              {opt.cta} →
            </Link>
          </div>
        ))}
      </div>

      <p className="text-center text-body pb-16">
        Sudah punya akun?{' '}
        <Link to="/login" className="font-semibold text-primary">
          Masuk di sini
        </Link>
      </p>
    </div>
  );
}
