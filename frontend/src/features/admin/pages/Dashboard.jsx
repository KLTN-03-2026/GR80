import { useState, useEffect, useRef } from "react";
import "./Dashboard.css";

/* ── DATA ── */
const statsData = [
  {
    label: "Tổng doanh thu",
    value: "1,250,000,000",
    unit: "VND",
    change: "+20.9%",
    positive: true,
    spark: [40, 55, 45, 70, 60, 80, 75, 95],
    color: "#F97316",
    colorLight: "#FFF3E0",
  },
  {
    label: "Tổng đơn hàng",
    value: "3,842",
    unit: "đơn",
    change: "+4.22%",
    positive: true,
    spark: [30, 40, 35, 55, 50, 65, 60, 72],
    color: "#3B82F6",
    colorLight: "#EFF6FF",
  },
  {
    label: "Khách hàng mới",
    value: "156",
    unit: "người",
    change: "+5 hôm nay",
    positive: true,
    spark: [20, 35, 28, 45, 40, 52, 48, 60],
    color: "#10B981",
    colorLight: "#ECFDF5",
  },
  {
    label: "Tồn kho cảnh báo",
    value: "78",
    unit: "%",
    change: "Tốt",
    positive: true,
    spark: [60, 65, 70, 68, 72, 75, 74, 78],
    color: "#8B5CF6",
    colorLight: "#F5F3FF",
  },
];

const chartData = [
  { label: "T4/1", value: 320, prev: 210 },
  { label: "T4/2", value: 480, prev: 350 },
  { label: "T4/3", value: 390, prev: 280 },
  { label: "T4/4", value: 860, prev: 500 },
  { label: "T4/5", value: 640, prev: 420 },
  { label: "T4/6", value: 540, prev: 390 },
  { label: "T4/7", value: 430, prev: 310 },
  { label: "T4/8", value: 580, prev: 440 },
];

const topProducts = [
  { name: "Saffron Negin Premium", sub: "Iran loại 1 cao cấp", sales: 1245, pct: 92, color: "#F97316" },
  { name: "Mật ong Saffron",       sub: "Kết hợp mật ong nguyên chất", sales: 934,  pct: 71, color: "#F59E0B" },
  { name: "Trà Hoa Saffron",       sub: "Saffron & trà hoa hồng", sales: 612,  pct: 46, color: "#EC4899" },
  { name: "Saffron Pushal",        sub: "Loại thượng hạng Iran", sales: 398,  pct: 30, color: "#8B5CF6" },
];

const recentOrders = [
  { id: "PO/61-3841", customer: "Nguyễn Văn Hoàng", initials: "NH", date: "24/06/2024", amount: "2.960.000", status: "Đã giao",    sColor: "#15803D", sBg: "#DCFCE7" },
  { id: "PO/61-3842", customer: "Minh Thu",          initials: "MT", date: "24/06/2024", amount: "960.000",   status: "Đang xử lý", sColor: "#B45309", sBg: "#FEF3C7" },
  { id: "PO/61-3843", customer: "Huyền Trần",        initials: "HT", date: "23/06/2024", amount: "6.200.000", status: "Đã hủy",     sColor: "#B91C1C", sBg: "#FEE2E2" },
  { id: "PO/61-3845", customer: "Anh Leo",            initials: "AL", date: "23/06/2024", amount: "1.100.000", status: "Đã giao",    sColor: "#15803D", sBg: "#DCFCE7" },
  { id: "PO/61-3846", customer: "Lan Phương",         initials: "LP", date: "22/06/2024", amount: "3.450.000", status: "Đang xử lý", sColor: "#B45309", sBg: "#FEF3C7" },
];

/* ── Sparkline SVG ── */
function Sparkline({ data, color }) {
  const w = 80, h = 32;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * (h - 4) - 2;
    return `${x},${y}`;
  });
  const path = `M${pts.join("L")}`;
  const fill = `M${pts[0]}L${pts.join("L")}L${w},${h}L0,${h}Z`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <defs>
        <linearGradient id={`sg-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={fill} fill={`url(#sg-${color.replace("#", "")})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle
        cx={pts[pts.length - 1].split(",")[0]}
        cy={pts[pts.length - 1].split(",")[1]}
        r="3" fill={color}
      />
    </svg>
  );
}

/* ── Bar Chart ── */
function BarChart({ data }) {
  const max = Math.max(...data.map(d => d.value));
  return (
    <div className="db-chart-bars">
      {data.map((d, i) => (
        <div key={i} className="db-bar-col">
          <div className="db-bar-track">
            <div
              className="db-bar-fill db-bar-prev"
              style={{ height: `${(d.prev / max) * 100}%` }}
            />
            <div
              className={`db-bar-fill db-bar-cur ${i === 3 ? "db-bar-peak" : ""}`}
              style={{ height: `${(d.value / max) * 100}%`, animationDelay: `${i * 60}ms` }}
            />
          </div>
          <span className="db-bar-label">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

/* ── Main Dashboard ── */
export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => { setMounted(true); }, []);

  return (
    <div className={`db-page ${mounted ? "db-mounted" : ""}`}>

      {/* ── Page Header ── */}
      <div className="db-page-header">
        <div>
          <h1 className="db-page-title">Tổng quan hệ thống</h1>
          <p className="db-page-sub">Báo cáo hiệu suất kinh doanh · 24 Tháng 6, 2024</p>
        </div>
        <div className="db-header-actions">
          <button className="db-btn-ghost">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            Báo cáo
          </button>
          <button className="db-btn-primary">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Xuất báo cáo
          </button>
        </div>
      </div>

      {/* ── Stats Grid ── */}
      <div className="db-stats-grid">
        {statsData.map((s, i) => (
          <div
            key={i}
            className="db-stat-card"
            style={{ "--accent": s.color, "--accent-light": s.colorLight, animationDelay: `${i * 80}ms` }}
          >
            <div className="db-stat-top">
              <span className="db-stat-label">{s.label}</span>
              <span className={`db-stat-badge ${s.positive ? "pos" : "neg"}`}>{s.change}</span>
            </div>
            <div className="db-stat-bottom">
              <div>
                <div className="db-stat-value">{s.value}</div>
                <div className="db-stat-unit">{s.unit}</div>
              </div>
              <Sparkline data={s.spark} color={s.color} />
            </div>
            <div className="db-stat-bar">
              <div className="db-stat-bar-fill" style={{ width: `${(i + 1) * 22}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* ── Mid Row ── */}
      <div className="db-mid-row">

        {/* Chart */}
        <div className="db-card db-chart-card">
          <div className="db-card-head">
            <div>
              <div className="db-card-title">Doanh thu theo kỳ</div>
              <div className="db-card-sub">Phân tích tháng 4 · 2024</div>
            </div>
            <div className="db-chart-legend">
              <span className="db-legend-dot" style={{ background: "#F97316" }} /> Kỳ này
              <span className="db-legend-dot" style={{ background: "#E5E7EB" }} /> Kỳ trước
            </div>
          </div>
          <BarChart data={chartData} />
        </div>

        {/* Top Products */}
        <div className="db-card db-products-card">
          <div className="db-card-head">
            <div className="db-card-title">Sản phẩm bán chạy</div>
            <button className="db-link-btn">Xem tất cả →</button>
          </div>
          <div className="db-product-list">
            {topProducts.map((p, i) => (
              <div key={i} className="db-product-item">
                <div className="db-product-rank" style={{ color: p.color, background: `${p.color}15` }}>
                  {i + 1}
                </div>
                <div className="db-product-info">
                  <div className="db-product-name">{p.name}</div>
                  <div className="db-product-sub">{p.sub}</div>
                  <div className="db-product-bar-wrap">
                    <div className="db-product-bar-track">
                      <div
                        className="db-product-bar-fill"
                        style={{ width: `${p.pct}%`, background: p.color }}
                      />
                    </div>
                  </div>
                </div>
                <div className="db-product-sales" style={{ color: p.color }}>
                  {p.sales.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Orders Table ── */}
      <div className="db-card db-orders-card">
        <div className="db-card-head">
          <div>
            <div className="db-card-title">Đơn hàng gần đây</div>
            <div className="db-card-sub">{recentOrders.length} đơn trong hôm nay</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="db-icon-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
              </svg>
            </button>
            <button className="db-icon-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="5" r="1" fill="currentColor"/>
                <circle cx="12" cy="12" r="1" fill="currentColor"/>
                <circle cx="12" cy="19" r="1" fill="currentColor"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="db-table-wrap">
          <table className="db-table">
            <thead>
              <tr>
                <th>Mã đơn hàng</th>
                <th>Khách hàng</th>
                <th>Ngày đặt</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o, i) => (
                <tr key={i} className="db-tr" style={{ animationDelay: `${i * 50}ms` }}>
                  <td>
                    <span className="db-order-id">{o.id}</span>
                  </td>
                  <td>
                    <div className="db-customer">
                      <div className="db-avatar">{o.initials}</div>
                      <span>{o.customer}</span>
                    </div>
                  </td>
                  <td className="db-date">{o.date}</td>
                  <td className="db-amount">{o.amount} ₫</td>
                  <td>
                    <span className="db-status" style={{ color: o.sColor, background: o.sBg }}>
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="db-table-footer">
          <span className="db-footer-text">Hiển thị 5 trong 48 đơn hàng</span>
          <div className="db-pagination">
            <button className="db-page-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
            {[1, 2, 3].map(p => (
              <button key={p} className={`db-page-btn ${page === p ? "active" : ""}`} onClick={() => setPage(p)}>{p}</button>
            ))}
            <button className="db-page-btn" onClick={() => setPage(p => Math.min(3, p + 1))}>›</button>
          </div>
        </div>
      </div>

    </div>
  );
}