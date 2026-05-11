import { useState, useEffect } from "react";
import PageHeader from "../components/PageHeader";
import "./ProductList.css";

/* ── Mock data ── */
const PRODUCTS = [
  {
    id: 1,
    name: "Truffle Beef Burger",
    category: "Món chính",
    price: 450000,
    status: "active",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=80&h=80&fit=crop&q=80",
  },
  {
    id: 2,
    name: "Quinoa Power Bowl",
    category: "Salads",
    price: 340000,
    status: "active",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=80&h=80&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Artisan Glazed Donuts",
    category: "Tráng miệng",
    price: 195000,
    status: "inactive",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=80&h=80&fit=crop&q=80",
  },
  {
    id: 4,
    name: "Vanilla Cold Brew",
    category: "Đồ uống",
    price: 135000,
    status: "active",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=80&h=80&fit=crop&q=80",
  },
  {
    id: 5,
    name: "Spicy Pepperoni Pizza",
    category: "Pizza",
    price: 510000,
    status: "active",
    img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=80&h=80&fit=crop&q=80",
  },
  {
    id: 6,
    name: "Crispy Chicken Burger",
    category: "Burgers",
    price: 320000,
    status: "active",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=80&h=80&fit=crop&q=80",
  },
  {
    id: 7,
    name: "Caesar Salad Premium",
    category: "Salads",
    price: 185000,
    status: "inactive",
    img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=80&h=80&fit=crop&q=80",
  },
  {
    id: 8,
    name: "Matcha Latte",
    category: "Đồ uống",
    price: 75000,
    status: "active",
    img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=80&h=80&fit=crop&q=80",
  },
];

const CATEGORIES = ["Tất cả món", "Burgers", "Pizza", "Salads", "Tráng miệng", "Đồ uống", "Món chính"];

const STATUS_OPTIONS = [
  { label: "Tất cả trạng thái", value: "all" },
  { label: "Hoạt động",         value: "active"   },
  { label: "Không hoạt động",   value: "inactive" },
];

const SORT_OPTIONS = [
  { label: "Mới nhất",      value: "newest"   },
  { label: "Cũ nhất",       value: "oldest"   },
  { label: "Giá tăng dần",  value: "price_asc"  },
  { label: "Giá giảm dần",  value: "price_desc" },
];

/* ── Format VND ── */
const vnd = n => n.toLocaleString("vi-VN") + " VND";

/* ── Icons ── */
const IconEdit = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const IconTrash = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);
const IconPlus = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

/* ── ProductRow ── */
function ProductRow({ product, index }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <tr className="pl-row" style={{ animationDelay: `${index * 55}ms` }}>
      {/* Hình ảnh */}
      <td className="pl-td pl-td--img">
        <div className="pl-img-wrap">
          {!imgErr ? (
            <img
              src={product.img}
              alt={product.name}
              className="pl-img"
              onError={() => setImgErr(true)}
            />
          ) : (
            <div className="pl-img-fallback">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
            </div>
          )}
        </div>
      </td>

      {/* Tên món */}
      <td className="pl-td">
        <span className="pl-name">{product.name}</span>
      </td>

      {/* Danh mục */}
      <td className="pl-td">
        <span className="pl-cat-badge">{product.category}</span>
      </td>

      {/* Giá */}
      <td className="pl-td">
        <span className="pl-price">{vnd(product.price)}</span>
      </td>

      {/* Trạng thái */}
      <td className="pl-td">
        <span className={`pl-status ${product.status === "active" ? "pl-status--on" : "pl-status--off"}`}>
          <span className="pl-status-dot" />
          {product.status === "active" ? "HOẠT ĐỘNG" : "KHÔNG HOẠT ĐỘNG"}
        </span>
      </td>

      {/* Hành động */}
      <td className="pl-td pl-td--actions">
        <div className="pl-actions">
          <button className="pl-action-btn pl-action-btn--edit" title="Chỉnh sửa"><IconEdit /></button>
          <button className="pl-action-btn pl-action-btn--del"  title="Xoá"><IconTrash /></button>
        </div>
      </td>
    </tr>
  );
}

/* ── Main ── */
export default function ProductList() {
  const [mounted,    setMounted]   = useState(false);
  const [search,     setSearch]    = useState("");
  const [status,     setStatus]    = useState("all");
  const [sort,       setSort]      = useState("newest");
  const [activeTab,  setActiveTab] = useState("Tất cả món");
  const [page,       setPage]      = useState(1);
  const PER_PAGE = 5;

  useEffect(() => { setMounted(true); }, []);

  /* Filter + sort */
  const filtered = PRODUCTS.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === "all" || p.status === status;
    const matchCat    = activeTab === "Tất cả món" || p.category === activeTab;
    return matchSearch && matchStatus && matchCat;
  }).sort((a, b) => {
    if (sort === "price_asc")  return a.price - b.price;
    if (sort === "price_desc") return b.price - a.price;
    if (sort === "oldest")     return a.id - b.id;
    return b.id - a.id; // newest
  });

  const totalPages  = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated   = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const activeCount = PRODUCTS.filter(p => p.status === "active").length;

  return (
    <div className={`pl-page ${mounted ? "pl-mounted" : ""}`}>

      {/* ── Page Header ── */}
      <PageHeader
        title="Quản lý thực đơn"
        subtitle="Tổ chức và quản lý toàn bộ sản phẩm"
        search={search}
        onSearch={v => { setSearch(v); setPage(1); }}
        placeholder="Tìm kiếm món..."
        filters={[
          {
            value: status,
            options: STATUS_OPTIONS,
            onChange: v => { setStatus(v); setPage(1); },
          },
          {
            value: sort,
            options: SORT_OPTIONS,
            onChange: v => setSort(v),
          },
        ]}
        actions={
          <button className="pl-add-btn">
            <IconPlus />
            Thêm món mới
          </button>
        }
      />

      {/* ── Stats ── */}
      <div className="pl-stats">
        <div className="pl-stat-card">
          <div className="pl-stat-icon pl-stat-icon--total">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </div>
          <div>
            <div className="pl-stat-label">TỔNG SẢN PHẨM</div>
            <div className="pl-stat-value">{PRODUCTS.length} món</div>
          </div>
        </div>
        <div className="pl-stat-card">
          <div className="pl-stat-icon pl-stat-icon--active">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <div>
            <div className="pl-stat-label">ĐANG KINH DOANH</div>
            <div className="pl-stat-value pl-stat-value--green">{activeCount} món</div>
          </div>
        </div>
      </div>

      {/* ── Category Tabs ── */}
      <div className="pl-tabs">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`pl-tab ${activeTab === cat ? "pl-tab--active" : ""}`}
            onClick={() => { setActiveTab(cat); setPage(1); }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── Table ── */}
      <div className="pl-table-card">
        <div className="pl-table-wrap">
          <table className="pl-table">
            <thead>
              <tr className="pl-thead-row">
                <th className="pl-th">HÌNH ẢNH</th>
                <th className="pl-th">TÊN MÓN</th>
                <th className="pl-th">DANH MỤC</th>
                <th className="pl-th">GIÁ</th>
                <th className="pl-th">TRẠNG THÁI</th>
                <th className="pl-th">HÀNH ĐỘNG</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={6} className="pl-empty">
                    <div className="pl-empty-inner">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C4B8B0" strokeWidth="1.5">
                        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                      </svg>
                      <p>Không tìm thấy sản phẩm nào</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginated.map((p, i) => <ProductRow key={p.id} product={p} index={i} />)
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pl-footer">
          <span className="pl-footer-text">
            Hiển thị từ {filtered.length === 0 ? 0 : (page - 1) * PER_PAGE + 1} đến{" "}
            {Math.min(page * PER_PAGE, filtered.length)} trên tổng số {filtered.length} món
          </span>
          <div className="pl-pagination">
            <button
              className="pl-page-btn"
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
            >
              ‹
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                className={`pl-page-btn ${page === p ? "active" : ""}`}
                onClick={() => setPage(p)}
              >
                {p}
              </button>
            ))}
            <button
              className="pl-page-btn"
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}