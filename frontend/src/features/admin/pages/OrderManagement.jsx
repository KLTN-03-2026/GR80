import React, { useState } from 'react';
import './OrderManagement.css';

const orders = [
  {
    id: 1,
    customer: "Nguyễn Văn A",
    phone: "0901234567",
    date: "14:30 - 25/10/2023",
    total: "450.000đ",
    status: "ĐANG GIAO",
    payment: "ĐÃ THANH TOÁN",
    statusColor: "blue"
  },
  {
    id: 2,
    customer: "Trần Thị B",
    phone: "0987654321",
    date: "15:15 - 25/10/2023",
    total: "1.200.000đ",
    status: "CHỜ XÁC NHẬN",
    payment: "CHỜ THANH TOÁN",
    statusColor: "yellow"
  },
  {
    id: 3,
    customer: "Lê Minh C",
    phone: "0933111222",
    date: "10:05 - 25/10/2023",
    total: "285.000đ",
    status: "ĐÃ GIAO",
    payment: "ĐÃ THANH TOÁN",
    statusColor: "green"
  },
];

export default function OrderManagement() {
  const [activeTab, setActiveTab] = useState("Tất cả");
  const [searchTerm, setSearchTerm] = useState("");

  const tabs = ["Tất cả", "Chờ xác nhận", "Đang xử lý", "Đang giao", "Đã giao", "Đã hủy"];

  return (
    <div className="order-management">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Quản lý Đơn hàng</h1>
        </div>

        <div className="header-actions">
          <div className="search-container">
            <input
              type="text"
              placeholder="Tìm kiếm đơn hàng..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="export-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Xuất File
          </button>
          <button className="add-order-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Thêm Đơn hàng
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">📋</div>
          <div>
            <p className="stat-label">Tổng đơn hàng</p>
            <p className="stat-number">152</p>
          </div>
          <div className="growth">+12%</div>
        </div>

        <div className="stat-card processing">
          <div className="stat-icon">📦</div>
          <div>
            <p className="stat-label">Đang xử lý</p>
            <p className="stat-number">12</p>
          </div>
          <div className="status-tag">Cần chú ý</div>
        </div>

        <div className="stat-card delivered">
          <div className="stat-icon">✅</div>
          <div>
            <p className="stat-label">Đã giao</p>
            <p className="stat-number">135</p>
          </div>
          <div className="status-tag">Tháng này</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <button className="filter-advanced">Lọc Nâng Cao</button>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="order-table">
          <thead>
            <tr>
              <th>KHÁCH HÀNG</th>
              <th>NGÀY ĐẶT</th>
              <th>TỔNG TIỀN</th>
              <th>TRẠNG THÁI</th>
              <th>THANH TOÁN</th>
              <th>THAO TÁC</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={order.id} className="order-row" style={{ animationDelay: `${index * 60}ms` }}>
                <td>
                  <div className="customer-info">
                    <div className="customer-name">{order.customer}</div>
                    <div className="customer-phone">{order.phone}</div>
                  </div>
                </td>
                <td className="order-date">{order.date}</td>
                <td className="order-total">{order.total}</td>
                <td>
                  <span className={`status-pill ${order.statusColor}`}>
                    {order.status}
                  </span>
                </td>
                <td>
                  <span className="payment-pill">
                    {order.payment}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn view" title="Xem chi tiết">👁️</button>
                    <button className="action-btn edit" title="Chỉnh sửa">✏️</button>
                    <button className="action-btn delete" title="Xóa">🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="table-footer">
          <p>Hiển thị 1 - 10 trên 152 đơn hàng</p>
          <div className="pagination">
            <button className="page-arrow">‹</button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
            <button className="page-btn">...</button>
            <button className="page-btn">16</button>
            <button className="page-arrow">›</button>
          </div>
        </div>
      </div>
    </div>
  );
}