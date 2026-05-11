import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const [form, setForm] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Cập nhật mật khẩu thành công (demo)");
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <div className="forgot-password-header">
          <span className="icon">🔒</span>
          <h2>Quên mật khẩu?</h2>
          <p>
            Vui lòng nhập email và mật khẩu mới của bạn để cập nhật lại quyền truy cập.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <span>📧</span>
            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <span>🔒</span>
            <input
              type="password"
              name="newPassword"
              placeholder="Mật khẩu mới"
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <span>🔒</span>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Xác nhận mật khẩu mới"
              onChange={handleChange}
            />
          </div>

          <button className="btn-update-password">Cập nhật Mật khẩu</button>
        </form>

        <Link to="/login" className="back-to-login">
          ← Quay lại Đăng nhập
        </Link>

        <div className="promotion">
          <p>🎉 Giảm ngay 20% cho đơn hàng đầu tiên sau khi đổi mật khẩu!</p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;