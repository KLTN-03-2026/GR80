import React, { useState } from 'react';
import './UserManagement.css';

const users = [
  {
    id: 1,
    avatar: "https://i.pravatar.cc/40?img=1",
    name: "Lê Thu Hà",
    email: "ha.le@gourmetbites.vn",
    role: "QUẢN TRỊ VIÊN",
    roleColor: "orange",
    status: "active",
    joinDate: "12/10/2023"
  },
  {
    id: 2,
    avatar: "https://i.pravatar.cc/40?img=2",
    name: "Trần Minh Quân",
    email: "quan.tm@gourmetbites.vn",
    role: "NHÂN VIÊN",
    roleColor: "blue",
    status: "active",
    joinDate: "05/11/2023"
  },
  {
    id: 3,
    avatar: "https://i.pravatar.cc/40?img=3",
    name: "Nguyễn Văn Dũng",
    email: "dung.nv@gmail.com",
    role: "KHÁCH HÀNG",
    roleColor: "green",
    status: "locked",
    joinDate: "20/12/2023"
  },
  {
    id: 4,
    avatar: "https://i.pravatar.cc/40?img=4",
    name: "Phạm Mai Anh",
    email: "maianh@gourmetbites.vn",
    role: "NHÂN VIÊN",
    roleColor: "blue",
    status: "active",
    joinDate: "15/01/2024"
  },
];

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    if (filter === "all") return matchesSearch;
    if (filter === "active") return matchesSearch && user.status === "active";
    if (filter === "locked") return matchesSearch && user.status === "locked";
    return matchesSearch;
  });

  return (
    <div className="user-management">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Quản lý Người dùng</h1>
          <p className="page-subtitle">Quản lý phân quyền và trạng thái hoạt động của hệ thống Saffron Harvest.</p>
        </div>

        <div className="header-actions">
          <div className="search-container">
            <input
              type="text"
              placeholder="Tìm kiếm người dùng..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="export-btn">Export</button>
          <button className="add-user-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add User
          </button>
          <div className="user-profile">
            <div className="avatar">
              <img src="https://i.pravatar.cc/36" alt="Admin" />
            </div>
            <div>
              <div className="admin-name">Admin Gourmet</div>
              <div className="admin-role">Quản trị viên</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <span className="filter-label">LỌC THEO:</span>
        <div className="filter-buttons">
          <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>Tất cả</button>
          <button className={`filter-btn ${filter === 'active' ? 'active' : ''}`} onClick={() => setFilter('active')}>Hoạt động</button>
          <button className={`filter-btn ${filter === 'locked' ? 'active' : ''}`} onClick={() => setFilter('locked')}>Không hoạt động</button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div>
            <p className="stat-label">TỔNG SỐ NGƯỜI DÙNG</p>
            <p className="stat-number">1,284</p>
          </div>
          <div className="growth">+12%</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👤</div>
          <div>
            <p className="stat-label">NGƯỜI DÙNG MỚI HÔM NAY</p>
            <p className="stat-number">42</p>
          </div>
          <div className="growth green">+5 today</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon live">⚡</div>
          <div>
            <p className="stat-label">NGƯỜI DÙNG ĐANG HOẠT ĐỘNG</p>
            <p className="stat-number">892</p>
          </div>
          <div className="live-dot">● Live</div>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="user-table">
          <thead>
            <tr>
              <th>NGƯỜI DÙNG</th>
              <th>VAI TRÒ</th>
              <th>TRẠNG THÁI</th>
              <th>NGÀY THAM GIA</th>
              <th>HÀNH ĐỘNG</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <tr key={user.id} className="user-row" style={{ animationDelay: `${index * 50}ms` }}>
                <td>
                  <div className="user-info">
                    <img src={user.avatar} alt={user.name} className="user-avatar" />
                    <div>
                      <div className="user-name">{user.name}</div>
                      <div className="user-email">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`role-badge ${user.roleColor}`}>{user.role}</span>
                </td>
                <td>
                  <span className={`status-badge ${user.status}`}>
                    {user.status === 'active' ? '● Hoạt động' : '● Bị khóa'}
                  </span>
                </td>
                <td className="join-date">{user.joinDate}</td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn edit" title="Chỉnh sửa">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                    <button className="action-btn lock" title="Khóa tài khoản">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <rect x="5" y="11" width="14" height="10" rx="2" />
                        <path d="M12 5a4 4 0 0 1 4 4v2" />
                      </svg>
                    </button>
                    <button className="action-btn delete" title="Xóa">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2 2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="table-footer">
          <p>Hiển thị 1 - 4 trong 1,284 người dùng</p>
          <div className="pagination">
            <button className="page-arrow">‹</button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
            <button className="page-btn">...</button>
            <button className="page-btn">321</button>
            <button className="page-arrow">›</button>
          </div>
        </div>
      </div>
    </div>
  );
}