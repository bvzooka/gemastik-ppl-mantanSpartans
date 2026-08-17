import { Link } from 'react-router-dom';
import Button from './Button';

export default function PublicNavbar({ showBack = false }) {
  return (
    <header className="bg-white border-b border-border h-[68px] flex items-center px-8 sticky top-0 z-10">
      <div className="flex items-center gap-8 flex-1">
        {showBack ? (
          <Link to="/" className="text-body text-sm hover:text-ink transition">
            ← Beranda
          </Link>
        ) : null}
      </div>

      <Link to="/" className="flex items-center gap-3 absolute left-1/2 -translate-x-1/2">
        <span className="bg-primary text-white size-[30px] rounded-full flex items-center justify-center font-extrabold text-[15px]">
          K
        </span>
        <span className="font-bold text-lg text-ink">
          Kerj<span className="text-primary">Able</span>
        </span>
      </Link>

      <div className="flex items-center gap-6 flex-1 justify-end">
        <Link to="/login" className="text-sm font-semibold text-ink hover:text-primary transition">
          Masuk
        </Link>
        <Button as={Link} to="/pilih-akun" variant="primary" size="sm">
          Daftar
        </Button>
      </div>
    </header>
  );
}
