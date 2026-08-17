import { NavLink, Link } from 'react-router-dom';

const links = [
  { to: '/dashboard', label: 'Beranda' },
  { to: '/lowongan-cocok', label: 'Lowongan Cocok' },
  { to: '/lamaran-saya', label: 'Lamaran Saya' },
  { to: '/persiapan-interview', label: 'Persiapan Interview' },
  { to: '/pendamping', label: 'Pendamping' },
  { to: '/profil', label: 'Profil' },
];

export default function DashboardNavbar() {
  return (
    <header className="bg-white border-b border-border h-[63px] flex items-center px-8 gap-10 sticky top-0 z-10">
      <Link to="/dashboard" className="flex items-center gap-3">
        <span className="bg-primary text-white size-[30px] rounded-full flex items-center justify-center font-extrabold text-[15px]">
          K
        </span>
        <span className="font-bold text-lg text-ink">
          Kerj<span className="text-primary">Able</span>
        </span>
      </Link>

      <nav className="flex items-center gap-7 flex-1">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `text-sm transition ${
                isActive ? 'text-primary font-bold' : 'text-body font-medium hover:text-ink'
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="bg-primary-soft text-primary-dark size-[34px] rounded-full flex items-center justify-center font-bold text-sm">
        B
      </div>
    </header>
  );
}
