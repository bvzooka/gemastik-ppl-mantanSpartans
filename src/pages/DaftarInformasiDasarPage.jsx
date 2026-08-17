import { useNavigate } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import Button from '../components/Button';
import { Field, Input, Select } from '../components/Field';

export default function DaftarInformasiDasarPage() {
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    // Langkah 2–4 (Profil Disabilitas, Keterampilan, Ringkasan) belum
    // diimplementasikan di prototype ini — langsung ke dashboard.
    navigate('/dashboard');
  }

  return (
    <div className="min-h-screen bg-canvas">
      <PublicNavbar showBack />

      <div className="max-w-[730px] mx-auto pt-10 px-4">
        <div className="flex items-center justify-between text-[13px] font-semibold mb-3">
          <span className="text-muted">
            Langkah <span className="text-primary">1 dari 4</span>
          </span>
          <span className="text-muted">25%</span>
        </div>
        <div className="h-1.5 rounded-full bg-track overflow-hidden mb-8">
          <div className="h-full bg-primary-dark rounded-full" style={{ width: '25%' }} />
        </div>

        <div className="bg-white border border-border rounded-[18px] p-9">
          <h1 className="text-[28px] font-extrabold text-ink tracking-tight">Informasi Dasar</h1>
          <p className="text-body text-[15px] mt-1.5 mb-7">Mulai dengan data pribadimu</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Field label="Nama lengkap">
              <Input placeholder="Budi" required />
            </Field>
            <Field label="Email">
              <Input type="email" placeholder="budi@email.com" required />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Kota">
                <Select defaultValue="Jakarta">
                  <option>Jakarta</option>
                  <option>Bandung</option>
                  <option>Surabaya</option>
                  <option>Yogyakarta</option>
                </Select>
              </Field>
              <Field label="No. HP">
                <Input placeholder="0812 3456 7890" required />
              </Field>
            </div>

            <div className="flex justify-end pt-2">
              <Button type="submit" variant="dark">
                Lanjut →
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
