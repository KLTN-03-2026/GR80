import "./PageHeader.css";

/**
 * PageHeader – dùng chung cho mọi trang admin
 * Props:
 *   title        string  – tên trang
 *   subtitle     string  – mô tả nhỏ
 *   search       string  – giá trị ô tìm kiếm
 *   onSearch     fn      – onChange handler
 *   placeholder  string
 *   filters      array   – [{ label, value, options:[{label,value}], onChange }]
 *   actions      node    – JSX nút bên phải (vd: nút "Thêm mới")
 */
export default function PageHeader({
  title,
  subtitle,
  search = "",
  onSearch,
  placeholder = "Tìm kiếm...",
  filters = [],
  actions,
}) {
  return (
    <div className="ph-wrap">
      {/* Title block */}
      <div className="ph-title-block">
        <h1 className="ph-title">{title}</h1>
        {subtitle && <p className="ph-subtitle">{subtitle}</p>}
      </div>

      {/* Controls */}
      <div className="ph-controls">
        {/* Search */}
        {onSearch && (
          <div className="ph-search">
            <svg className="ph-search-ico" width="15" height="15" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              className="ph-search-input"
              placeholder={placeholder}
              value={search}
              onChange={e => onSearch(e.target.value)}
            />
          </div>
        )}

        {/* Filters */}
        {filters.map((f, i) => (
          <div key={i} className="ph-select-wrap">
            <select
              className="ph-select"
              value={f.value}
              onChange={e => f.onChange(e.target.value)}
            >
              {f.options.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <svg className="ph-select-chevron" width="13" height="13" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        ))}

        {/* Actions slot */}
        {actions && <div className="ph-actions">{actions}</div>}
      </div>
    </div>
  );
}