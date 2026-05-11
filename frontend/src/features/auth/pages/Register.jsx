import { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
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
    alert("Đăng ký thành công (demo)");
  };

  return (
    <div className="register-container">

      <div className="register-card">

        {/* LEFT IMAGE */}
        <div className="register-left">
          <div className="overlay">
            <h2>Hương vị nướng đích thực từ ngọn lửa</h2>
            <p>
              Đăng ký ngay để nhận ưu đãi 20% cho đơn hàng đầu tiên và tích điểm mỗi ngày.
            </p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="register-right">
          <h2>Tạo tài khoản mới</h2>
          <p className="sub">
            Tham gia cộng đồng Flame&Grilled để trải nghiệm tinh hoa ẩm thực
          </p>

          <form onSubmit={handleSubmit}>
            <div className="input">
              <span>👤</span>
              <input
                type="text"
                name="fullName"
                placeholder="Nguyễn Văn A"
                onChange={handleChange}
              />
            </div>

            <div className="input">
              <span>📧</span>
              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                onChange={handleChange}
              />
            </div>

            <div className="input">
              <span>📱</span>
              <input
                type="text"
                name="phone"
                placeholder="0123456789"
                onChange={handleChange}
              />
            </div>

            <div className="row">
              <div className="input">
                <span>🔒</span>
                <input
                  type="password"
                  name="password"
                  placeholder="Mật khẩu"
                  onChange={handleChange}
                />
              </div>

              <div className="input">
                <span>🔒</span>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Xác nhận"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="terms">
              <input type="checkbox" />
              <span>
                Tôi đồng ý với <b>Điều khoản & Chính sách</b>
              </span>
            </div>

            <button className="btn-register">Đăng ký ngay →</button>
          </form>

          <p className="login-link">
            Bạn đã có tài khoản? <Link to="/login">Đăng nhập ngay</Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;