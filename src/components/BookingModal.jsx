import { useEffect, useState } from 'react';
import { Phone, X, Copy, Check, MapPin } from 'lucide-react';
import { HOTLINE_DISPLAY, HOTLINE_RAW } from '../data/venues';

export default function BookingModal({ venue, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(HOTLINE_RAW);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      className="dialog-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Đặt bàn Karaoke Hà Nội"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="dialog-card">
        <button
          type="button"
          className="icon-btn dialog-close"
          onClick={onClose}
          aria-label="Đóng"
        >
          <X size={17} />
        </button>

        <div className="section-eyebrow" style={{ marginBottom: 4 }}>
          Đặt bàn nhanh 24/7
        </div>

        <a href={`tel:${HOTLINE_RAW}`} className="dialog-number">
          {HOTLINE_DISPLAY}
        </a>

        <p style={{ color: '#9e9689', fontSize: '0.86rem' }}>
          Gọi hotline để giữ phòng ngay tại quán bạn chọn
        </p>

        {venue && (
          <div className="dialog-venue">
            <strong>{venue.name}</strong>
            <span>
              <MapPin size={13} style={{ verticalAlign: 'middle', marginRight: 4, color: '#d4af37' }} />
              {venue.address} • {venue.district}
            </span>
          </div>
        )}

        <div className="concierge-actions" style={{ marginTop: venue ? 0 : 20 }}>
          <a href={`tel:${HOTLINE_RAW}`} className="btn-luxe" style={{ flex: 1 }}>
            <Phone size={15} />
            Gọi đặt bàn ngay
          </a>
          <button type="button" className="btn-outline" onClick={copyPhone}>
            {copied ? <Check size={15} color="#d4af37" /> : <Copy size={15} />}
            {copied ? 'Đã copy' : 'Copy SĐT'}
          </button>
        </div>
      </div>
    </div>
  );
}
