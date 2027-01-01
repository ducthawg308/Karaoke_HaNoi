import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { HOTLINE_DISPLAY, HOTLINE_RAW } from '../data/venues';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap topbar-inner">
        <a href="#top" className="brand-lockup">
          <span className="brand-label">
            <strong>Karaoke Hà Nội</strong>
            <span>karaokehanoi.club</span>
          </span>
        </a>

        <nav className="nav-menu" aria-label="Điều hướng chính">
          <a href="#districts">Theo quận</a>
          <a href="#directory">Danh sách quán</a>
          <a href="#hotline">Đặt bàn</a>
        </nav>

        <div className="topbar-actions">
          <a href={`tel:${HOTLINE_RAW}`} className="btn-luxe btn-sm nav-cta">
            <Phone size={14} />
            <span>Đặt bàn</span>
            <span className="hide-md">• {HOTLINE_DISPLAY}</span>
          </a>

          <button
            type="button"
            className="icon-btn mobile-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Mở menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-nav">
          <a href="#districts" onClick={() => setMobileOpen(false)}>
            Khám phá theo quận
          </a>
          <a href="#directory" onClick={() => setMobileOpen(false)}>
            Danh sách 90 quán
          </a>
          <a href={`tel:${HOTLINE_RAW}`} className="mobile-nav-call" onClick={() => setMobileOpen(false)}>
            <Phone size={15} />
            Gọi đặt bàn ngay: {HOTLINE_DISPLAY}
          </a>
        </div>
      )}
    </header>
  );
}
