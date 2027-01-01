import { useState } from 'react';
import { Phone, Copy, Check } from 'lucide-react';
import { HOTLINE_DISPLAY, HOTLINE_RAW } from '../data/venues';

export default function BookingBanner() {
  const [copied, setCopied] = useState(false);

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
    <section className="concierge-banner" id="hotline">
      <div className="wrap">
        <div className="concierge-frame">
          <div className="section-eyebrow">Hotline đặt bàn toàn hệ thống</div>
          <h2 className="section-title">Giữ phòng VIP cho đêm nay</h2>
          <p className="section-note" style={{ margin: '10px auto 0' }}>
            Gọi trực tiếp một số duy nhất để được tư vấn chọn quán theo quận và giữ phòng ngay.
          </p>

          <a href={`tel:${HOTLINE_RAW}`} className="concierge-phone">
            {HOTLINE_DISPLAY}
          </a>

          <div className="concierge-actions">
            <a href={`tel:${HOTLINE_RAW}`} className="btn-luxe">
              <Phone size={16} />
              Đặt bàn ngay • {HOTLINE_DISPLAY}
            </a>
            <button type="button" className="btn-outline" onClick={copyPhone}>
              {copied ? <Check size={16} color="#d4af37" /> : <Copy size={16} />}
              {copied ? 'Đã sao chép số' : 'Copy SĐT'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
