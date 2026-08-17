import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import PilihAkunPage from './pages/PilihAkunPage';
import DaftarInformasiDasarPage from './pages/DaftarInformasiDasarPage';
import DashboardPage from './pages/DashboardPage';
import ComingSoonPage from './pages/ComingSoonPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/pilih-akun" element={<PilihAkunPage />} />
        <Route path="/daftar/informasi-dasar" element={<DaftarInformasiDasarPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* Sisa 50% flow — belum diimplementasikan */}
        <Route path="/lowongan-cocok" element={<ComingSoonPage title="Lowongan Cocok" />} />
        <Route path="/lamaran-saya" element={<ComingSoonPage title="Lamaran Saya" />} />
        <Route path="/persiapan-interview" element={<ComingSoonPage title="Simulasi Wawancara" />} />
        <Route path="/pendamping" element={<ComingSoonPage title="Pendamping Pencari Kerja" />} />
        <Route path="/profil" element={<ComingSoonPage title="Profil Pencari Kerja" />} />
      </Routes>
    </BrowserRouter>
  );
}
