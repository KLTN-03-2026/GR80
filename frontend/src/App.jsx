import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import ForgotPassword from "./features/auth/pages/ForgotPassword";

import AdminLayout from "./features/admin/components/AdminLayout";
import Dashboard from "./features/admin/pages/Dashboard";
import Category from "./features/admin/pages/Category";
import Productlist from "./features/admin/pages/Productlist";
import RoleGroups from "./features/admin/pages/RoleGroups";
import PermissionDetail from "./features/admin/pages/PermissionDetail";
import UserManagement from "./features/admin/pages/UserManagement";
import OrderManagement from "./features/admin/pages/OrderManagement";
import AttendanceManagement from "./features/admin/pages/AttendanceManagement";
import SalaryManagement from "./features/admin/pages/SalaryManagement";




function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* ADMIN */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="categories" element={<Category />} />
          <Route path="products" element={<Productlist />} />
          <Route path="roles" element={<RoleGroups />} />
          <Route path="permissions" element={<PermissionDetail />} />
          <Route path="accounts" element={<UserManagement />} />
          <Route path="orders" element={<OrderManagement />} />
          <Route path="attendance" element={<AttendanceManagement />} />
          <Route path="salary" element={<SalaryManagement />} />

        </Route>

        {/* DEFAULT */}
        <Route path="/" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
        </Route>
        <Route path="/" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;