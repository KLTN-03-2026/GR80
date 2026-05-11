import React, { useState } from 'react';
import './PermissionDetail.css';

const modules = [
  { id: 1, name: "Dashboard", icon: "📊", view: true, add: false, edit: false, delete: false },
  { id: 2, name: "Sản phẩm", icon: "📦", view: true, add: true, edit: true, delete: false },
  { id: 3, name: "Đơn hàng", icon: "🛒", view: true, add: true, edit: true, delete: true },
  { id: 4, name: "Danh mục", icon: "📑", view: true, add: true, edit: false, delete: false },
  { id: 5, name: "Người dùng", icon: "👤", view: true, add: false, edit: false, delete: false },
  { id: 6, name: "Mã giảm giá", icon: "🏷️", view: true, add: true, edit: true, delete: true },
  { id: 7, name: "Đặt bàn", icon: "🍽️", view: true, add: true, edit: true, delete: false },
  { id: 8, name: "Tiền lương", icon: "💰", view: false, add: false, edit: false, delete: false },
];

export default function PermissionDetail() {
  const [selectedRole, setSelectedRole] = useState("Quản lý cửa hàng");
  const [permissions, setPermissions] = useState(modules);

  const togglePermission = (moduleId, action) => {
    setPermissions(prev =>
      prev.map(item =>
        item.id === moduleId
          ? { ...item, [action]: !item[action] }
          : item
      )
    );
  };

  return (
    <div className="permission-main">
      {/* Header */}
      <div className="permission-header">
        <div>
          <div className="breadcrumb">
            QUẢN TRỊ VIÊN &nbsp;›&nbsp; <span className="active">PHÂN QUYỀN CHI TIẾT</span>
          </div>
          <h1 className="permission-title">Phân quyền chi tiết</h1>
        </div>

        <div className="role-selector">
          <label>CHỌN NHÓM QUYỀN</label>
          <select 
            value={selectedRole} 
            onChange={(e) => setSelectedRole(e.target.value)}
          >
            <option value="Quản lý cửa hàng">Quản lý cửa hàng</option>
            <option value="Quản trị viên">Quản trị viên</option>
            <option value="Nhân viên bếp">Nhân viên bếp</option>
            <option value="Phục vụ">Phục vụ</option>
          </select>
        </div>
      </div>

      {/* Permission Matrix */}
      <div className="matrix-container">
        <div className="matrix-header">
          <div className="matrix-title">
            <span className="dot"></span>
            Ma trận quyền hạn
          </div>
          
          <div className="filter-options">
            <label>
              <input type="checkbox" defaultChecked /> Chưa cấp
            </label>
            <label>
              <input type="checkbox" defaultChecked /> Đã cấp
            </label>
          </div>
        </div>

        <table className="permission-table">
          <thead>
            <tr>
              <th>MODULE / TÍNH NĂNG</th>
              <th>XEM</th>
              <th>THÊM</th>
              <th>SỬA</th>
              <th>XÓA</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((module) => (
              <tr key={module.id}>
                <td>
                  <div className="module-cell">
                    <span className="module-icon">{module.icon}</span>
                    <span className="module-name">{module.name}</span>
                  </div>
                </td>
                <td>
                  <button 
                    className={`check-box ${module.view ? 'checked' : ''}`}
                    onClick={() => togglePermission(module.id, 'view')}
                  >
                    {module.view && '✔'}
                  </button>
                </td>
                <td>
                  <button 
                    className={`check-box ${module.add ? 'checked' : ''}`}
                    onClick={() => togglePermission(module.id, 'add')}
                  >
                    {module.add && '✔'}
                  </button>
                </td>
                <td>
                  <button 
                    className={`check-box ${module.edit ? 'checked' : ''}`}
                    onClick={() => togglePermission(module.id, 'edit')}
                  >
                    {module.edit && '✔'}
                  </button>
                </td>
                <td>
                  <button 
                    className={`check-box ${module.delete ? 'checked' : ''}`}
                    onClick={() => togglePermission(module.id, 'delete')}
                  >
                    {module.delete && '✔'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="permission-footer">
        <div className="last-updated">
          Lần cuối cập nhật bởi <strong>Elena Rodriguez</strong> vào 14:30 hôm nay.
        </div>
        <div className="footer-actions">
          <button className="btn-cancel">Hủy bỏ</button>
          <button className="btn-save">Lưu thay đổi</button>
        </div>
      </div>
    </div>
  );
}