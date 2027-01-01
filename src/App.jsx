import { useState, useEffect, useMemo } from 'react';
import { Phone, ArrowUp } from 'lucide-react';
import { VENUES, HOTLINE_DISPLAY, HOTLINE_RAW } from './data/venues';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DistrictGrid from './components/DistrictGrid';
import VenueDirectory from './components/VenueDirectory';
import BookingBanner from './components/BookingBanner';
import BookingModal from './components/BookingModal';

export default function App() {
  const [selectedDistrict, setSelectedDistrict] = useState('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [callVenue, setCallVenue] = useState(null);
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      setShowTop(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const districts = useMemo(() => {
    const map = new Map();
    VENUES.forEach((v) => {
      if (!map.has(v.district)) {
        map.set(v.district, {
          name: v.district,
          count: 0,
          sampleAddress: v.address,
        });
      }
      map.get(v.district).count += 1;
    });
    return Array.from(map.values());
  }, []);

  const namedDistrictCount = useMemo(
    () => districts.filter((d) => d.name !== 'Khu vực khác').length,
    [districts]
  );

  const handleSelectDistrict = (districtName) => {
    setSelectedDistrict(districtName);
    setSearchQuery('');
    const el = document.getElementById('directory');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenCall = (venue) => {
    setCallVenue(venue || null);
    setCallModalOpen(true);
  };

  return (
    <>
      <div
        className="progress-line"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <Navbar />

      <main>
        <HeroSection
          totalVenues={VENUES.length}
          totalDistricts={namedDistrictCount}
        />

        <DistrictGrid
          districts={districts}
          selectedDistrict={selectedDistrict}
          onSelectDistrict={handleSelectDistrict}
        />

        <VenueDirectory
          venues={VENUES}
          districts={districts}
          selectedDistrict={selectedDistrict}
          onSelectDistrict={setSelectedDistrict}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenCall={handleOpenCall}
        />

        <BookingBanner />
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>© 2026 karaokehanoi.club – Danh bạ Karaoke Hà Nội</span>
          <a href={`tel:${HOTLINE_RAW}`} style={{ color: '#e6cb7a', fontWeight: 600 }}>
            Hotline đặt phòng: {HOTLINE_DISPLAY}
          </a>
        </div>
      </footer>

      <div className="float-dock">
        {showTop && (
          <button
            type="button"
            className="icon-btn float-top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Lên đầu trang"
          >
            <ArrowUp size={17} />
          </button>
        )}
        <a href={`tel:${HOTLINE_RAW}`} className="btn-luxe float-call-btn">
          <Phone size={16} />
          <span>Đặt bàn ngay • {HOTLINE_DISPLAY}</span>
        </a>
      </div>

      {callModalOpen && (
        <BookingModal venue={callVenue} onClose={() => setCallModalOpen(false)} />
      )}
    </>
  );
}
