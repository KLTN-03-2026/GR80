import React, { useState } from 'react';
import './RoleGroups.css';

const roles = [
  {
    id: 1,
    name: "Quản trị viên",
    icon: "🛡️",
    description: "Toàn quyền hệ thống, quản lý cấu hình và người dùng",
    accounts: 2,
    status: "active",
  },
  {
    id: 2,
    name: "Quản lý cửa hàng",
    icon: "🏪",
    description: "Quản lý tồn kho, doanh thu và nhân viên cửa hàng",
    accounts: 5,
    status: "active",
  },
  {
    id: 3,
    name: "Nhân viên bếp",
    icon: "👨‍🍳",
    description: "Xem danh sách đơn món, cập nhật trạng thái món ăn",
    accounts: 12,
    status: "active",
  },
  {
    id: 4,
    name: "Phục vụ",
    icon: "🍽️",
    description: "Order món, quản lý bàn và thanh toán hóa đơn",
    accounts: 25,
    status: "active",
  },
  {
    id: 5,
    name: "Nhân viên thời vụ",
    icon: "⏳",
    description: "Nhóm quyền tạm thời cho các chiến dịch mùa vụ",
    accounts: 0,
    status: "inactive",
  },
];

export default function RoleGroups() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRoles = roles.filter(role =>
    role.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="role-main-container">
      {/* Header */}
      <div className="role-header">
        <div className="role-header-left">
          <div className="logo-icon">🍛</div>
          <div>
            <h1 className="role-title">Quản lý Nhóm quyền</h1>
            <p className="role-subtitle">Định nghĩa các vai trò và quyền hạn truy cập trong hệ thống.</p>
          </div>
        </div>

        <div className="role-header-right">
          <div className="search-box">
            <input
              type="text"
              placeholder="Tìm kiếm nhóm quyền..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="add-btn">
            <span>+</span> Thêm nhóm quyền
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-icon">🛡️</div>
          <div>
            <p className="stat-label">Tổng số nhóm</p>
            <p className="stat-number">12</p>
          </div>
          <span className="status-badge stable">Ổn định</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div>
            <p className="stat-label">Tài khoản được gán</p>
            <p className="stat-number">48</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🔐</div>
          <div>
            <p className="stat-label">Nhóm đang hoạt động</p>
            <p className="stat-number">10</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="role-table">
          <thead>
            <tr>
              <th>TÊN NHÓM QUYỀN</th>
              <th>MÔ TẢ</th>
              <th>SỐ TÀI KHOẢN</th>
              <th>TRẠNG THÁI</th>
              <th>THAO TÁC</th>
            </tr>
          </thead>
          <tbody>
            {filteredRoles.map((role, index) => (
              <tr key={role.id} className="role-row" style={{ animationDelay: `${index * 60}ms` }}>
                <td>
                  <div className="role-name-cell">
                    <span className="role-icon">{role.icon}</span>
                    <span className="role-name">{role.name}</span>
                  </div>
                </td>
                <td className="description">{role.description}</td>
                <td className="account-count">
                  <span className="count-badge">👤 {role.accounts}</span>
                </td>
                <td>
                  <span className={`status-pill ${role.status}`}>
                    {role.status === 'active' ? 'HOẠT ĐỘNG' : 'KHÔNG HOẠT ĐỘNG'}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn view" title="Xem"><span>👁️</span></button>
                    <button className="action-btn edit" title="Sửa"><span>✏️</span></button>
                    <button className="action-btn delete" title="Xóa"><span>🗑️</span></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="pagination">
          <p className="showing-text">Hiển thị 5 trong 12 nhóm quyền</p>
          <div className="page-numbers">
            <button className="page-btn">1</button>
            <button className="page-btn active">2</button>
            <button className="page-btn">3</button>
            <button className="page-btn">→</button>
          </div>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="bottom-banner">
        <div className="banner-content">
          <h3>Bạn cần hỗ trợ phân quyền chi tiết?</h3>
          <p>
            Tính năng Phân quyền nâng cao cho phép bạn kiểm soát chính xác từng hành động:<br />
            Xem, Sửa, Xóa cho mỗi thực thể trong hệ thống.
          </p>
        </div>
        <button className="explore-btn">Khám phá ngay →</button>
      </div>
    </div>
  );
}