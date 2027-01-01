import { useState, useEffect } from 'react';
import { Phone, ArrowDownRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_IMAGES, HOTLINE_DISPLAY, HOTLINE_RAW } from '../data/venues';

const SLIDE_LABELS = [
  'Không gian phòng VIP hiện đại',
  'Hệ thống ánh sáng & âm thanh chuẩn Club',
  'Phòng tiệc & sinh nhật sang trọng',
  'Thiết kế Lounge & KTV đẳng cấp',
  'Không gian tiếp khách & giải trí trung tâm',
];

export default function HeroSection({ totalVenues, totalDistricts }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => setIdx((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
  const nextSlide = () => setIdx((prev) => (prev + 1) % HERO_IMAGES.length);

  return (
    <section className="hero-editorial" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker">Night Club • Karaoke VIP • Hà Nội</div>
          <h1>
            Đặt phòng <em>Karaoke VIP</em> Hà Nội
          </h1>
          <p className="hero-desc">
            Tổng hợp quán karaoke, KTV và bar club nổi bật ở các quận Hà Nội. Chọn quán theo khu
            vực – gọi một số duy nhất để đặt phòng.
          </p>

          <div className="hero-actions">
            <a href={`tel:${HOTLINE_RAW}`} className="btn-luxe btn-hero-cta">
              <Phone size={17} />
              Đặt bàn ngay • {HOTLINE_DISPLAY}
            </a>
            <a href="#directory" className="btn-outline btn-hero-sec">
              Chọn quán theo quận
              <ArrowDownRight size={16} />
            </a>
          </div>

          <div className="hero-metrics">
            <div className="metric-item">
              <strong>{totalVenues}</strong>
              <span>Địa điểm</span>
            </div>
            <div className="metric-item">
              <strong>{totalDistricts}</strong>
              <span>Quận &amp; Huyện</span>
            </div>
            <div className="metric-item">
              <strong>24/7</strong>
              <span>Giữ phòng nhanh</span>
            </div>
          </div>
        </div>

        <div className="hero-showcase">
          {HERO_IMAGES.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={SLIDE_LABELS[i] || 'Không gian Karaoke Hà Nội'}
              className={`showcase-img ${i === idx ? 'active' : ''}`}
            />
          ))}
          <div className="showcase-vignette" aria-hidden="true" />

          <div className="showcase-footer">
            <div className="showcase-caption">
              <small>Không gian nổi bật</small>
              <span>{SLIDE_LABELS[idx]}</span>
            </div>

            <div className="showcase-controls">
              <span className="showcase-counter">
                0{idx + 1}/0{HERO_IMAGES.length}
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={prevSlide}
                aria-label="Ảnh trước"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={nextSlide}
                aria-label="Ảnh tiếp theo"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
