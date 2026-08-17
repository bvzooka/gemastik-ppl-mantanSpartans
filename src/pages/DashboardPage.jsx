import { Link } from 'react-router-dom';
import DashboardNavbar from '../components/DashboardNavbar';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { Card } from '../components/Field';

const stats = [
  { label: 'Lowongan Cocok', value: '6' },
  { label: 'Lamaran Terkirim', value: '3' },
  { label: 'Wawancara Dijadwalkan', value: '1' },
  { label: 'Profil Lengkap', value: '85%' },
];

const jobs = [
  {
    initial: 'T',
    title: 'Customer Support Specialist',
    company: 'Tokopedia',
    match: 92,
    tags: ['Jakarta', 'Remote', 'Teknologi'],
    reason:
      'Cocok karena full remote, sesuai kemampuan komunikasi kamu, dan perusahaan sudah siap akomodasi tunanetra.',
  },
  {
    initial: 'K',
    title: 'Junior Data Annotator',
    company: 'Kata.ai',
    match: 87,
    tags: ['Bandung', 'Remote', 'AI / Data'],
    reason:
      'Cocok karena full remote, sesuai kemampuan komunikasi kamu, dan perusahaan sudah siap akomodasi tunanetra.',
  },
  {
    initial: 'B',
    title: 'Content Writer Inklusif',
    company: 'Bukalapak',
    match: 81,
    tags: ['Jakarta', 'Hybrid', 'Media'],
    reason:
      'Cocok karena full remote, sesuai kemampuan komunikasi kamu, dan perusahaan sudah siap akomodasi tunanetra.',
  },
  {
    initial: 'G',
    title: 'Junior UI Designer',
    company: 'Gojek',
    match: 78,
    tags: ['Jakarta', 'Hybrid', 'Teknologi'],
    reason:
      'Cocok karena full remote, sesuai kemampuan komunikasi kamu, dan perusahaan sudah siap akomodasi tunanetra.',
  },
  {
    initial: 'M',
    title: 'Administrative Assistant',
    company: 'Bank Mandiri',
    match: 72,
    tags: ['Surabaya', 'Onsite', 'Perbankan'],
    reason:
      'Cocok karena full remote, sesuai kemampuan komunikasi kamu, dan perusahaan sudah siap akomodasi tunanetra.',
  },
  {
    initial: 'TR',
    title: 'Software Engineer (Backend)',
    company: 'Traveloka',
    match: 68,
    tags: ['Jakarta', 'Remote', 'Teknologi'],
    reason:
      'Cocok karena full remote, sesuai kemampuan komunikasi kamu, dan perusahaan sudah siap akomodasi tunanetra.',
  },
];

const tagColors = {
  Remote: 'bg-primary-soft text-primary-dark',
  Hybrid: 'bg-primary-soft text-primary-dark',
  Onsite: 'bg-primary-soft text-primary-dark',
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <DashboardNavbar />

      <div className="max-w-6xl mx-auto px-8 py-10">
        <h1 className="text-3xl font-extrabold text-ink tracking-tight">Halo, Budi!</h1>
        <p className="text-body mt-2">Ini lowongan yang cocok untukmu hari ini, hasil cocokan AI.</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {stats.map((s) => (
            <Card key={s.label} className="p-5">
              <p className="text-[13px] font-semibold text-muted">{s.label}</p>
              <p className="text-3xl font-extrabold text-primary mt-3 tracking-tight">{s.value}</p>
            </Card>
          ))}
        </div>

        <div className="flex items-center justify-between mt-10 mb-4">
          <h2 className="text-xl font-bold text-ink">AI Match Feed</h2>
          <Link to="/lowongan-cocok" className="text-primary text-sm font-semibold">
            Lihat semua →
          </Link>
        </div>

        <div className="space-y-4">
          {jobs.map((job) => (
            <Card key={job.title} className="p-6">
              <div className="flex items-start gap-4">
                <div className="size-12 rounded-xl bg-subtle flex items-center justify-center font-bold text-body shrink-0">
                  {job.initial}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-lg text-ink">{job.title}</h3>
                      <p className="text-body text-sm mt-0.5">{job.company}</p>
                    </div>
                    <Badge variant="match">{job.match}% cocok</Badge>
                  </div>

                  <div className="flex gap-2 mt-4 flex-wrap">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                          tagColors[tag] || 'bg-subtle text-body'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="bg-[#F7F5FE] rounded-[10px] px-4 py-3 mt-4 text-sm">
                    <span className="font-semibold text-primary-dark">Cocok karena:</span>{' '}
                    <span className="text-body">{job.reason}</span>
                  </div>

                  <div className="flex gap-3 mt-4">
                    <Button variant="outline" size="sm">
                      Lihat Detail
                    </Button>
                    <Button variant="primary" size="sm">
                      Lamar Sekarang
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
