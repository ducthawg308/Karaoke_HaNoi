import { useState, useMemo } from 'react';
import { Search, X, LayoutGrid, List, RotateCcw, ChevronDown } from 'lucide-react';
import VenueCard from './VenueCard';
import { normalizeVi } from '../utils/vietnamese';
import { HOTLINE_DISPLAY, HOTLINE_RAW } from '../data/venues';

const VENUE_TYPES = ['Tất cả', 'Karaoke VIP', 'Music Box', 'Club & KTV'];
const PAGE_SIZE = 18;

export default function VenueDirectory({
  venues,
  districts,
  selectedDistrict,
  onSelectDistrict,
  searchQuery,
  onSearchChange,
  onOpenCall,
}) {
  const [selectedType, setSelectedType] = useState('Tất cả');
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const keyword = normalizeVi(searchQuery);
    const list = venues.filter((v) => {
      if (selectedDistrict !== 'Tất cả' && v.district !== selectedDistrict) return false;
      if (selectedType !== 'Tất cả' && v.type !== selectedType) return false;
      if (keyword) {
        const target = normalizeVi(`${v.name} ${v.address} ${v.district} ${v.type}`);
        if (!target.includes(keyword)) return false;
      }
      return true;
    });

    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    }
    if (sortBy === 'district') {
      return [...list].sort((a, b) => a.district.localeCompare(b.district, 'vi'));
    }
    return list;
  }, [venues, selectedDistrict, selectedType, searchQuery, sortBy]);

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const resetAll = () => {
    onSelectDistrict('Tất cả');
    onSearchChange('');
    setSelectedType('Tất cả');
    setSortBy('default');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section className="section-block" id="directory">
      <div className="wrap">
        <div className="section-header-row">
          <div>
            <div className="section-eyebrow">Danh bạ đầy đủ</div>
            <h2 className="section-title">Quán karaoke theo khu vực</h2>
          </div>
          <p className="section-note">
            Lọc nhanh theo quận, loại hình phòng hát hoặc tìm trực tiếp theo tên quán, tuyến đường.
          </p>
        </div>

        <div className="filter-dock">
          <div className="filter-row-main">
            <div className="search-field">
              <Search size={17} className="search-field-icon" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Tìm tên quán hoặc đường... (vd: Monaco, Lê Đức Thọ, Cầu Giấy)"
                aria-label="Tìm tên quán hoặc đường"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="clear-input-btn"
                  onClick={() => onSearchChange('')}
                  aria-label="Xóa tìm kiếm"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <select
              className="select-pill"
              value={selectedDistrict}
              onChange={(e) => {
                onSelectDistrict(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Chọn quận"
            >
              <option value="Tất cả">Tất cả quận ({venues.length})</option>
              {districts.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name} ({d.count})
                </option>
              ))}
            </select>

            <select
              className="select-pill"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sắp xếp"
            >
              <option value="default">Thứ tự mặc định</option>
              <option value="name-asc">Tên quán A–Z</option>
              <option value="district">Theo quận</option>
            </select>

            <button
              type="button"
              className="icon-btn view-toggle-desktop"
              onClick={() => setViewMode((m) => (m === 'grid' ? 'list' : 'grid'))}
              title={viewMode === 'grid' ? 'Chuyển sang dạng danh sách' : 'Chuyển sang dạng lưới'}
              aria-label="Đổi kiểu hiển thị"
            >
              {viewMode === 'grid' ? <List size={16} /> : <LayoutGrid size={16} />}
            </button>
          </div>

          <div className="filter-row-sub">
            <div className="chip-scroll">
              {VENUE_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  className={`filter-chip ${selectedType === type ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedType(type);
                    setVisibleCount(PAGE_SIZE);
                  }}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="results-bar">
          <span>
            Hiển thị <strong>{displayed.length}</strong> / {filtered.length} quán
            {selectedDistrict !== 'Tất cả' ? ` tại ${selectedDistrict}` : ''}
          </span>

          {(selectedDistrict !== 'Tất cả' || selectedType !== 'Tất cả' || searchQuery) && (
            <button type="button" className="mini-action" onClick={resetAll}>
              <RotateCcw size={13} />
              Xóa bộ lọc
            </button>
          )}
        </div>

        {displayed.length > 0 ? (
          <>
            <div className={`cards-grid ${viewMode === 'list' ? 'compact-list' : ''}`}>
              {displayed.map((venue, idx) => (
                <VenueCard
                  key={venue.id}
                  venue={venue}
                  indexNumber={idx + 1}
                  onOpenCall={onOpenCall}
                />
              ))}
            </div>

            {hasMore && (
              <div className="load-more-row">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                >
                  <ChevronDown size={16} />
                  Xem thêm ({filtered.length - displayed.length} quán)
                </button>
                <button
                  type="button"
                  className="btn-luxe"
                  onClick={() => setVisibleCount(filtered.length)}
                >
                  Xem tất cả ({filtered.length})
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-box">
            <h3 style={{ color: '#f5f0e8', marginBottom: 8 }}>Không tìm thấy quán phù hợp</h3>
            <p style={{ marginBottom: 20 }}>
              Thử đổi quận/từ khóa hoặc gọi trực tiếp {HOTLINE_DISPLAY} để được gợi ý quán gần bạn.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" className="btn-outline" onClick={resetAll}>
                Xem tất cả quán
              </button>
              <a href={`tel:${HOTLINE_RAW}`} className="btn-luxe">
                Gọi {HOTLINE_DISPLAY}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
