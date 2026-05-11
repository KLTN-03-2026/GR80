import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    showPassword: false,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const togglePassword = () => {
    setForm({ ...form, showPassword: !form.showPassword });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Đăng nhập thành công (demo)");
  };

  return (
    <div className="login-container">
      <div className="login-card fade-in">

        {/* LEFT */}
        <div className="login-left">
          <h2>🔥 Flame & Grilled</h2>
          <p>Đăng nhập để thưởng thức hương vị nướng đỉnh cao</p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <span>📧</span>
              <input
                type="email"
                name="email"
                placeholder="Nhập email"
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <span>🔒</span>
              <input
                type={form.showPassword ? "text" : "password"}
                name="password"
                placeholder="Nhập mật khẩu"
                onChange={handleChange}
              />
              <span className="toggle" onClick={togglePassword}>
                {form.showPassword ? "🙈" : "👁️"}
              </span>
            </div>

            <div className="options">
              <label>
                <input type="checkbox" /> Ghi nhớ
              </label>
              <span className="forgot">
                <Link to="/forgot-password">Quên mật khẩu?</Link>
              </span>
            </div>

            <button className="btn-login">Đăng nhập</button>
          </form>

          <p className="register">
            Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
          </p>
        </div>

        {/* RIGHT */}
        <div className="login-right">
          <div className="glass-box">
            <h3> 𝐁𝐁𝐐 𝐄𝐱𝐩𝐞𝐫𝐢𝐞𝐧𝐜𝐞</h3>
            <p>
              “Hương vị nướng đậm chất riêng – nơi mỗi món ăn là nghệ thuật.”
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;