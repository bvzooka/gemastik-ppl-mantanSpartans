import { Link, useNavigate } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import Button from '../components/Button';
import { Field, Input } from '../components/Field';

export default function LoginPage() {
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    navigate('/dashboard');
  }

  return (
    <div className="min-h-screen bg-canvas">
      <PublicNavbar showBack />

      <div className="flex justify-center py-16 px-4">
        <div className="bg-white border border-border rounded-[18px] w-full max-w-[460px] p-9">
          <h1 className="text-[26px] font-extrabold text-ink tracking-tight">Masuk ke akunmu</h1>
          <p className="text-body text-[15px] mt-2 mb-7">
            Lanjutkan pencarian kerja inklusifmu.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Field label="Email">
              <Input type="email" placeholder="budi@example.com" required />
            </Field>
            <Field label="Password">
              <Input type="password" placeholder="••••••••" required />
            </Field>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2.5 text-sm text-body">
                <input type="checkbox" className="size-[18px] rounded-[5px] border border-input-border accent-primary" />
                Ingat saya
              </label>
              <a href="#" className="text-sm font-semibold text-primary">
                Lupa password?
              </a>
            </div>

            <Button type="submit" variant="primary" className="w-full">
              Masuk
            </Button>

            <div className="flex items-center gap-3 text-xs text-placeholder">
              <div className="h-px bg-border flex-1" />
              atau
              <div className="h-px bg-border flex-1" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button type="button" variant="outline" className="flex-col leading-tight h-[60px] text-center text-sm">
                Masuk sebagai
                <br />
                Pencari Kerja
              </Button>
              <Button type="button" variant="outline" className="flex-col leading-tight h-[60px] text-center text-sm">
                Masuk sebagai
                <br />
                Perusahaan
              </Button>
            </div>
          </form>

          <p className="text-center text-sm text-body mt-6">
            Belum punya akun?{' '}
            <Link to="/pilih-akun" className="font-semibold text-primary">
              Daftar sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
