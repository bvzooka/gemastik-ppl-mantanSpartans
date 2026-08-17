import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import Button from '../components/Button';
import { Card } from '../components/Field';

const features = [
  {
    icon: 'AI',
    title: 'AI Matching Cerdas',
    desc: 'Algoritma kami mencocokkan kemampuan, preferensi, dan kebutuhan akomodasimu dengan lowongan yang tepat.',
  },
  {
    icon: 'A11Y',
    title: 'Ramah Disabilitas',
    desc: 'Antarmuka mengikuti standar WCAG 2.2 — kompatibel dengan screen reader dan navigasi keyboard.',
  },
  {
    icon: '✓',
    title: 'Employer Terverifikasi',
    desc: 'Setiap perusahaan mitra dievaluasi kesiapan akomodasinya sebelum bisa memasang lowongan.',
  },
];

const stats = [
  { value: '23 Juta+', label: 'Difabel di Indonesia' },
  { value: '1.200+', label: 'Lowongan Inklusif' },
  { value: '450+', label: 'Perusahaan Mitra' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      <section className="bg-gradient-to-b from-primary-tint to-canvas py-20 px-6 text-center">
        <span className="inline-flex items-center gap-2 bg-primary-soft text-primary-dark text-[13px] font-semibold px-4 py-2 rounded-full">
          <span className="size-[7px] rounded-full bg-primary" />
          Didukung AI untuk pencarian kerja yang adil
        </span>

        <h1 className="mt-8 text-4xl md:text-[54px] font-extrabold text-ink leading-[1.1] tracking-tight max-w-4xl mx-auto">
          Temukan Pekerjaan yang Benar-Benar Sesuai Kemampuanmu
        </h1>

        <p className="mt-6 text-lg text-body max-w-2xl mx-auto">
          Platform kerja inklusif berbasis AI untuk penyandang disabilitas Indonesia.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Button as={Link} to="/pilih-akun" variant="primary" size="lg">
            Cari Kerja
          </Button>
          <Button as={Link} to="/pilih-akun" variant="secondary" size="lg" className="bg-white">
            Saya Pemberi Kerja
          </Button>
        </div>
      </section>

      <section className="py-16 px-8 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((f) => (
          <Card key={f.title} className="bg-[#FCFCFE] p-7">
            <div className="size-11 rounded-xl bg-primary-soft flex items-center justify-center text-primary font-bold text-[15px] mb-6">
              {f.icon}
            </div>
            <h3 className="font-bold text-lg text-ink mb-2">{f.title}</h3>
            <p className="text-body text-[15px] leading-relaxed">{f.desc}</p>
          </Card>
        ))}
      </section>

      <section className="bg-[#14162B] py-12 px-8">
        <div className="max-w-4xl mx-auto grid grid-cols-3 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-white text-3xl md:text-[38px] font-extrabold tracking-tight">{s.value}</p>
              <p className="text-[#B9BCD4] text-sm mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-[#0E101F] py-6 text-center">
        <p className="text-[#8C90AC] text-[13px]">
          © 2026 KerjAble. Membangun kerja yang inklusif untuk semua.
        </p>
      </footer>
    </div>
  );
}
