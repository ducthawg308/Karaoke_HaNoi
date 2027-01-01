export default function DistrictGrid({ districts, selectedDistrict, onSelectDistrict }) {
  const named = districts.filter((d) => d.name !== 'Khu vực khác');

  return (
    <section className="section-block section-surface" id="districts">
      <div className="wrap">
        <div className="section-header-row">
          <div>
            <div className="section-eyebrow">Khu vực Hà Nội</div>
            <h2 className="section-title">Chọn theo quận Hà Nội</h2>
          </div>
          <p className="section-note">
            Chạm vào từng quận để lọc danh sách quán karaoke, KTV và Music Box tương ứng bên dưới.
          </p>
        </div>

        <div className="district-bento">
          {named.map((d, index) => (
            <button
              key={d.name}
              type="button"
              className={`district-tile ${selectedDistrict === d.name ? 'active' : ''}`}
              onClick={() => onSelectDistrict(d.name)}
            >
              <div className="district-tile-top">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span>{d.count} quán</span>
              </div>
              <strong>{d.name}</strong>
              <small>{d.sampleAddress}</small>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
