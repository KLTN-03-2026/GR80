import React, { useState } from 'react';
import './SalaryManagement.css';

const salaryData = [
  {
    id: 1,
    name: "Nguyễn Lam",
    position: "Executive Chef",
    totalHours: "22/22",
    baseSalary: "45.000.000",
    allowance: "5.000.000",
    deduction: "0",
    actual: "45.500.000"
  },
  {
    id: 2,
    name: "Trần Hoàng",
    position: "Restaurant Manager",
    totalHours: "21/22",
    baseSalary: "32.000.000",
    allowance: "2.500.000",
    deduction: "1.200.000",
    actual: "30.500.000"
  },
  {
    id: 3,
    name: "Lê Minh",
    position: "Head Sommelier",
    totalHours: "22/22",
    baseSalary: "28.000.000",
    allowance: "8.000.000",
    deduction: "0",
    actual: "32.900.000"
  },
  {
    id: 4,
    name: "Phạm Thảo",
    position: "Sous Chef",
    totalHours: "18/22",
    baseSalary: "24.000.000",
    allowance: "1.000.000",
    deduction: "500.000",
    actual: "22.700.000"
  },
];

export default function SalaryManagement() {
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [position, setPosition] = useState("VD: Executive Chef");
  const [hourlyRate, setHourlyRate] = useState(0);

  return (
    <div className="salary-management">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">Quản lý tiền lương</h1>

        <div className="header-actions">
          <div className="search-container">
            <input
              type="text"
              placeholder="Tìm kiếm giao dịch..."
              onChange={(e) => console.log(e.target.value)}
            />
          </div>
          <button className="export-btn">Xuất CSV</button>
        </div>
      </div>

      {/* Salary Input Form */}
      <div className="salary-form">
        <div className="form-header">
          <span className="form-icon">✏️</span>
          <h2>Nhập mức lương nhân viên</h2>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>CHỌN NHÂN VIÊN</label>
            <select value={selectedEmployee} onChange={(e) => setSelectedEmployee(e.target.value)}>
              <option value="">Chọn nhân viên...</option>
              <option value="1">Nguyễn Lam - Executive Chef</option>
              <option value="2">Trần Hoàng - Restaurant Manager</option>
              <option value="3">Lê Minh - Head Sommelier</option>
            </select>
          </div>

          <div className="form-group">
            <label>VỊ TRÍ</label>
            <select value={position} onChange={(e) => setPosition(e.target.value)}>
              <option>VD: Executive Chef</option>
              <option>Restaurant Manager</option>
              <option>Head Sommelier</option>
              <option>Sous Chef</option>
            </select>
          </div>

          <div className="form-group">
            <label>MỨC LƯƠNG (VND)/H</label>
            <div className="salary-input">
              <input
                type="number"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(e.target.value)}
              />
              <span className="currency">VND</span>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button className="view-list-btn">
            👥 Xem danh sách nhân viên
          </button>
          <button className="save-btn">
            💾 Lưu thông tin
          </button>
        </div>
      </div>

      {/* Salary List */}
      <div className="salary-list">
        <div className="list-header">
          <h2>Danh sách thực nhận</h2>
          <div className="list-actions">
            <div className="month-picker">
              Tháng 10, 2023 <span className="calendar">📅</span>
            </div>
            <button className="export-excel">📊 Xuất báo cáo Excel</button>
          </div>
        </div>

        <div className="table-container">
          <table className="salary-table">
            <thead>
              <tr>
                <th>NHÂN VIÊN</th>
                <th>TỔNG GIỜ LÀM</th>
                <th>MỨC LƯƠNG</th>
                <th>PHỤ CẤP</th>
                <th>KHẤU TRỪ</th>
                <th>THỰC NHẬN</th>
                <th>HOẠT ĐỘNG</th>
              </tr>
            </thead>
            <tbody>
              {salaryData.map((item, index) => (
                <tr key={item.id} className="salary-row" style={{ animationDelay: `${index * 50}ms` }}>
                  <td>
                    <div>
                      <div className="employee-name">{item.name}</div>
                      <div className="employee-position">{item.position}</div>
                    </div>
                  </td>
                  <td>{item.totalHours}</td>
                  <td>{item.baseSalary}</td>
                  <td className="positive">{item.allowance}</td>
                  <td className="negative">{item.deduction}</td>
                  <td className="actual-salary">{item.actual}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="action-btn edit">✏️</button>
                      <button className="action-btn delete">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <p>Hiển thị 10 trong 540 bản ghi</p>
          <div className="pagination">
            <button className="page-btn">Trước</button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">Tiếp</button>
          </div>
        </div>
      </div>

      {/* Bottom Status */}
      <div className="status-bar">
        <div className="status-item">
          <span className="green-dot"></span> HỆ THỐNG ỔN ĐỊNH
        </div>
        <div className="status-item">
          CẬP NHẬT LÚC: 14:30 TODAY
        </div>
        <div className="status-item">
          BẢO MẬT AES-256
        </div>
      </div>
    </div>
  );
}