import { MapPin, Phone } from 'lucide-react';
import { HOTLINE_DISPLAY, HOTLINE_RAW } from '../data/venues';

export default function VenueCard({ venue, indexNumber, onOpenCall }) {
  return (
    <article className="venue-item">
      <div className="venue-thumb">
        <img src={venue.image} alt={`${venue.name} - ${venue.address}`} loading="lazy" />
        <div className="venue-thumb-overlay" aria-hidden="true" />

        <div className="venue-top-tags">
          <span className="tag-gold">{venue.district}</span>
          <span className="tag-subtle">{venue.type}</span>
        </div>
      </div>

      <div className="venue-info">
        <div className="venue-name-row">
          <h3 className="venue-name">{venue.name}</h3>
          <span className="venue-index">#{String(indexNumber).padStart(2, '0')}</span>
        </div>

        <p className="venue-addr">
          <MapPin size={14} />
          <span>{venue.address}</span>
        </p>

        <div className="venue-footer-actions">
          <a
            href={`tel:${HOTLINE_RAW}`}
            className="btn-luxe btn-cta-full"
            onClick={(e) => {
              if (window.innerWidth >= 768) {
                e.preventDefault();
                onOpenCall(venue);
              }
            }}
          >
            <Phone size={15} />
            <span>Đặt bàn • {HOTLINE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
