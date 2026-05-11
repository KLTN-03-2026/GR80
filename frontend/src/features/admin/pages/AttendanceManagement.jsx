import React, { useState } from 'react';
import './AttendanceManagement.css';

const attendanceData = [
  {
    id: 1,
    initials: "LN",
    color: "#f59e0b",
    name: "Lê Nam",
    position: "Bếp trưởng",
    date: "24/10/2023",
    checkIn: "08:00",
    checkOut: "17:00",
    totalHours: "9.0h",
    status: "ĐÃ XÁC NHẬN",
    statusColor: "green"
  },
  {
    id: 2,
    initials: "MH",
    color: "#3b82f6",
    name: "Minh Hòa",
    position: "Phục vụ",
    date: "24/10/2023",
    checkIn: "08:15",
    checkOut: "17:00",
    totalHours: "8.75h",
    status: "XÁC NHẬN",
    statusColor: "yellow"
  },
  {
    id: 3,
    initials: "TT",
    color: "#8b5cf6",
    name: "Thanh Tâm",
    position: "Thu ngân",
    date: "24/10/2023",
    checkIn: "---",
    checkOut: "---",
    totalHours: "0.0h",
    status: "ĐÃ TỪ CHỐI",
    statusColor: "red"
  },
  {
    id: 4,
    initials: "AN",
    color: "#10b981",
    name: "Anh Ngọc",
    position: "Pha chế",
    date: "24/10/2023",
    checkIn: "07:55",
    checkOut: "16:45",
    totalHours: "8.8h",
    status: "TỪ CHỐI",
    statusColor: "pink"
  },
];

export default function AttendanceManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activePeriod, setActivePeriod] = useState("Ngày");

  const periods = ["Ngày", "Tuần", "Tháng"];

  const filteredData = attendanceData.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="attendance-management">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">Quản lý Chấm công</h1>

        <div className="header-right">
          <div className="search-container">
            <input
              type="text"
              placeholder="Tìm kiếm nhân viên..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="date-picker">
            Tháng 10, 2023
            <span className="calendar-icon">📅</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div>
            <p className="stat-label">TỔNG NHÂN VIÊN HIỆN DIỆN</p>
            <p className="stat-number">42 / 45</p>
            <p className="stat-sub">↗ 93% tham gia</p>
          </div>
          <div className="stat-icon">👥</div>
        </div>

        <div className="stat-card">
          <div>
            <p className="stat-label">TỔNG GIỜ LÀM TRONG THÁNG</p>
            <p className="stat-number">6,842h</p>
            <p className="stat-sub">Mục tiêu: 7,000h</p>
          </div>
          <div className="stat-icon clock">⏰</div>
        </div>

        <div className="stat-card warning">
          <div>
            <p className="stat-label">ĐI MUỘN / VỀ SỚM</p>
            <p className="stat-number">08</p>
            <p className="stat-sub red">▼ -2% so với tháng trước</p>
          </div>
          <div className="stat-icon alert">⚠️</div>
        </div>
      </div>

      {/* Table Section */}
      <div className="table-section">
        <div className="table-header">
          <div>
            <h2 className="section-title">Danh sách chấm công chi tiết</h2>
            <p className="section-subtitle">Dữ liệu được cập nhật theo thời gian thực</p>
          </div>
          <div className="table-actions">
            <div className="period-tabs">
              {periods.map(period => (
                <button
                  key={period}
                  className={`period-btn ${activePeriod === period ? 'active' : ''}`}
                  onClick={() => setActivePeriod(period)}
                >
                  {period}
                </button>
              ))}
            </div>
            <button className="add-btn">
              + Thêm chấm công mới
            </button>
          </div>
        </div>

        <div className="table-container">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>NHÂN VIÊN</th>
                <th>NGÀY</th>
                <th>GIỜ VÀO</th>
                <th>GIỜ RA</th>
                <th>TỔNG GIỜ</th>
                <th>TRẠNG THÁI</th>
                <th>THAO TÁC</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((record, index) => (
                <tr key={record.id} className="attendance-row" style={{ animationDelay: `${index * 50}ms` }}>
                  <td>
                    <div className="employee-info">
                      <div className="avatar" style={{ backgroundColor: record.color }}>
                        {record.initials}
                      </div>
                      <div>
                        <div className="employee-name">{record.name}</div>
                        <div className="employee-position">{record.position}</div>
                      </div>
                    </div>
                  </td>
                  <td className="date">{record.date}</td>
                  <td className="time">{record.checkIn}</td>
                  <td className="time">{record.checkOut}</td>
                  <td className="total-hours">{record.totalHours}</td>
                  <td>
                    <span className={`status-pill ${record.statusColor}`}>
                      {record.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="action-btn edit" title="Chỉnh sửa">✏️</button>
                      <button className="action-btn delete" title="Xóa">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="table-footer">
            <p>Hiển thị 1–10 trên 45 bản ghi</p>
            <div className="pagination">
              <button className="page-arrow">‹</button>
              <button className="page-btn active">1</button>
              <button className="page-btn">2</button>
              <button className="page-btn">3</button>
              <button className="page-arrow">›</button>
            </div>
          </div>
        </div>
      </div>

      {/* Note Box */}
      <div className="note-box">
        <div className="note-icon">ℹ️</div>
        <div className="note-content">
          <strong>Lưu ý quản trị:</strong> Các lượt chấm công bị đánh dấu "Từ chối" hoặc "Đã từ chối" sẽ được tự động đồng bộ hóa với hệ thống tính lương vào ngày 30 hàng tháng. Quản trị viên có thể sửa thủ công nếu có sự cố về máy chấm công v.v.
        </div>
      </div>
    </div>
  );
}