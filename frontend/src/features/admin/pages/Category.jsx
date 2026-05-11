import { useState, useEffect } from "react";
import "./Category.css";

/* ── Mock data ── */
const MOCK_CATEGORIES = [
  {
    id: 1,
    name: "Món Khai Vị",
    description: "Các món nhẹ nhàng kích thích vị giác trước bữa c...",
    status: "active",
    count: 42,
    highlight: true,
    children: [
      { id: 11, name: "Khai vị nóng", description: "Súp, chả giò, đồ chiên nóng...", status: "active", count: 22 },
      { id: 12, name: "Khai vị lạnh", description: "Gỏi, salad, đồ nguội...", status: "active", count: 20 },
    ],
  },
  {
    id: 2,
    name: "Món Chính",
    description: "Đặc sản vùng miền và các món tinh hoa của đầu ...",
    status: "active",
    count: 38,
    highlight: true,
    children: [],
  },
  {
    id: 3,
    name: "Tráng Miệng",
    description: "Bánh ngọt, trái cây và các loại kem thủ công.",
    status: "inactive",
    count: 15,
    highlight: true,
    children: [],
  },
  {
    id: 4,
    name: "Đồ Uống",
    description: "Rượu vang, cocktail và nước ép trái cây tươi.",
    status: "active",
    count: 27,
    highlight: true,
    children: [],
  },
];

/* ── Icons ── */
const IconSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
  </svg>
);
const IconChevronDown = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const IconChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m9 18 6-6-6-6" />
  </svg>
);
const IconEdit = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const IconTrash = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);
const IconFilter = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);
const IconPlus = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
const IconMore = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="5" r="1" fill="currentColor" /><circle cx="12" cy="12" r="1" fill="currentColor" />
    <circle cx="12" cy="19" r="1" fill="currentColor" />
  </svg>
);
const IconTrend = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
  </svg>
);
const IconWarning = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

/* ── StatusBadge ── */
function StatusBadge({ status }) {
  return (
    <span className={`cat-badge ${status === "active" ? "cat-badge--active" : "cat-badge--inactive"}`}>
      <span className="cat-badge-dot" />
      {status === "active" ? "HOẠT ĐỘNG" : "KHÔNG HOẠT ĐỘNG"}
    </span>
  );
}

/* ── CountBadge ── */
function CountBadge({ count, highlight }) {
  return (
    <span className={`cat-count ${highlight ? "cat-count--highlight" : ""}`}>
      {count} MÓN
    </span>
  );
}

/* ── CategoryRow ── */
function CategoryRow({ cat, index }) {
  const [expanded, setExpanded] = useState(cat.id === 1);
  const hasChildren = cat.children && cat.children.length > 0;

  return (
    <>
      <tr
        className="cat-row cat-row--parent"
        style={{ animationDelay: `${index * 60}ms` }}
      >
        <td>
          <div className="cat-name-cell">
            <button
              className={`cat-expand-btn ${hasChildren ? "" : "cat-expand-btn--hidden"}`}
              onClick={() => hasChildren && setExpanded(!expanded)}
            >
              {expanded ? <IconChevronDown /> : <IconChevronRight />}
            </button>
            <span className="cat-name-text">{cat.name}</span>
          </div>
        </td>
        <td className="cat-desc">{cat.description}</td>
        <td><StatusBadge status={cat.status} /></td>
        <td><CountBadge count={cat.count} highlight={cat.highlight} /></td>
        <td>
          <div className="cat-actions">
            <button className="cat-action-btn cat-action-btn--edit"><IconEdit /></button>
            <button className="cat-action-btn cat-action-btn--del"><IconTrash /></button>
          </div>
        </td>
      </tr>

      {hasChildren && expanded && cat.children.map((child, ci) => (
        <tr key={child.id} className="cat-row cat-row--child" style={{ animationDelay: `${(index * 60) + (ci + 1) * 40}ms` }}>
          <td>
            <div className="cat-name-cell cat-name-cell--child">
              <span className="cat-child-indent" />
              <span className="cat-name-text cat-name-text--child">{child.name}</span>
            </div>
          </td>
          <td className="cat-desc cat-desc--child">{child.description}</td>
          <td><StatusBadge status={child.status} /></td>
          <td>
            <span className="cat-count-plain">{child.count} món</span>
          </td>
          <td>
            <div className="cat-actions">
              <button className="cat-action-btn cat-action-btn--edit"><IconEdit /></button>
              <button className="cat-action-btn cat-action-btn--del"><IconTrash /></button>
            </div>
          </td>
        </tr>
      ))}
    </>
  );
}

/* ── Dropdown ── */
function Dropdown({ value, options, onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="cat-dropdown" onMouseLeave={() => setOpen(false)}>
      <button className="cat-dropdown-btn" onClick={() => setOpen(!open)}>
        {value}
        <IconChevronDown />
      </button>
      {open && (
        <div className="cat-dropdown-menu">
          {options.map((opt) => (
            <button
              key={opt.value}
              className={`cat-dropdown-item ${value === opt.label ? "active" : ""}`}
              onClick={() => { onChange(opt); setOpen(false); }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Main Category Page ── */
export default function Category() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState({ label: "Tất cả trạng thái", value: "all" });
  const [sortFilter, setSortFilter] = useState({ label: "Mới nhất", value: "newest" });
  const [currentPage, setCurrentPage] = useState(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const statusOptions = [
    { label: "Tất cả trạng thái", value: "all" },
    { label: "Hoạt động", value: "active" },
    { label: "Không hoạt động", value: "inactive" },
  ];

  const sortOptions = [
    { label: "Mới nhất", value: "newest" },
    { label: "Cũ nhất", value: "oldest" },
    { label: "A → Z", value: "az" },
    { label: "Nhiều món nhất", value: "most" },
  ];

  const filtered = MOCK_CATEGORIES.filter((cat) => {
    const matchSearch = cat.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      statusFilter.value === "all" ||
      (statusFilter.value === "active" && cat.status === "active") ||
      (statusFilter.value === "inactive" && cat.status === "inactive");
    return matchSearch && matchStatus;
  });

  return (
    <div className={`cat-page ${mounted ? "cat-page--mounted" : ""}`}>
      {/* ── Header ── */}
      <div className="cat-header">
        <div className="cat-header-left">
          <h1 className="cat-title">Quản lý Danh mục</h1>
          <p className="cat-subtitle">Tổ chức và phân loại thực đơn của bạn</p>
        </div>

        <div className="cat-header-controls">
          {/* Search */}
          <div className="cat-search">
            <span className="cat-search-icon"><IconSearch /></span>
            <input
              type="text"
              placeholder="Tìm kiếm danh mục..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="cat-search-input"
            />
          </div>

          {/* Status filter */}
          <Dropdown
            value={statusFilter.label}
            options={statusOptions}
            onChange={setStatusFilter}
          />

          {/* Sort filter */}
          <Dropdown
            value={sortFilter.label}
            options={sortOptions}
            onChange={setSortFilter}
          />

          {/* Add button */}
          <button className="cat-add-btn">
            <IconPlus />
            Thêm danh mục mới
          </button>
        </div>
      </div>

      {/* ── Stats Cards ── */}
      <div className="cat-stats">
        <div className="cat-stat-card cat-stat-card--primary">
          <div className="cat-stat-decoration" />
          <div className="cat-stat-content">
            <span className="cat-stat-label">TỔNG SỐ DANH MỤC</span>
            <span className="cat-stat-value">24</span>
            <span className="cat-stat-trend">
              <IconTrend />
              +3 trong tháng này
            </span>
          </div>
          <div className="cat-stat-graphic">
            <svg width="90" height="70" viewBox="0 0 90 70" fill="none">
              <rect x="10" y="20" width="22" height="22" rx="4" fill="#F97316" opacity="0.35" />
              <rect x="38" y="8" width="16" height="16" rx="8" fill="#FB923C" opacity="0.5" />
              <rect x="60" y="28" width="18" height="18" rx="4" fill="#FED7AA" opacity="0.8" />
              <rect x="20" y="46" width="12" height="12" rx="3" fill="#FDBA74" opacity="0.6" />
            </svg>
          </div>
        </div>

        <div className="cat-stat-card cat-stat-card--warning">
          <div className="cat-stat-content">
            <span className="cat-stat-label">DANH MỤC TRỐNG</span>
            <span className="cat-stat-value cat-stat-value--warn">02</span>
            <span className="cat-stat-warn-text">Cần cập nhật</span>
          </div>
          <div className="cat-stat-warn-icon">
            <IconWarning />
          </div>
        </div>
      </div>

      {/* ── Table Card ── */}
      <div className="cat-table-card">
        <div className="cat-table-header">
          <h2 className="cat-table-title">Danh sách các nhóm thực đơn</h2>
          <div className="cat-table-actions">
            <button className="cat-icon-btn"><IconFilter /></button>
            <button className="cat-icon-btn"><IconMore /></button>
          </div>
        </div>

        <div className="cat-table-wrap">
          <table className="cat-table">
            <thead>
              <tr>
                <th>TÊN DANH MỤC</th>
                <th>MÔ TẢ</th>
                <th>TRẠNG THÁI</th>
                <th>SỐ LƯỢNG MÓN</th>
                <th>THAO TÁC</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="cat-empty">Không tìm thấy danh mục nào</td>
                </tr>
              ) : (
                filtered.map((cat, i) => (
                  <CategoryRow key={cat.id} cat={cat} index={i} />
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="cat-pagination">
          <span className="cat-page-info">
            Hiển thị 1 đến {Math.min(4, filtered.length)} trong số 24 danh mục
          </span>
          <div className="cat-page-controls">
            <button
              className="cat-page-btn"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
            >
              ‹
            </button>
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                className={`cat-page-btn ${currentPage === p ? "active" : ""}`}
                onClick={() => setCurrentPage(p)}
              >
                {p}
              </button>
            ))}
            <button
              className="cat-page-btn"
              onClick={() => setCurrentPage(p => Math.min(3, p + 1))}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}