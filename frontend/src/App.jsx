import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import GuestLayout from './components/GuestLayout';
import UserLayout from './components/UserLayout';
import AdminLayout from './components/AdminLayout';
import About from './pages/About';
import ContactUs from './pages/ContactUs';
import Profile from './pages/Profile';
import UserDashboard from './pages/UserDashboard';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import Register from './pages/Register';
import KycStatus from './pages/KycStatus';
import SubmitKyc from './pages/SubmitKyc';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Guest Layout */}
          <Route element={<GuestLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/register" element={<Register />} />
            <Route path="/status" element={<KycStatus />} />
          </Route>

          {/* User Protected Routes with User Layout */}
          <Route element={<ProtectedRoute />}>
            <Route element={<UserLayout />}>
              <Route path="/user/home" element={<Home />} />
              <Route path="/user/about" element={<About />} />
              <Route path="/user/contact" element={<ContactUs />} />
              <Route path="/user/dashboard" element={<UserDashboard />} />
              <Route path="/user/profile" element={<Profile />} />
              <Route path="/user/submit" element={<SubmitKyc />} />
              <Route path="/user/update" element={<SubmitKyc isUpdate={true} />} />
            </Route>
          </Route>

          {/* Admin Protected Routes with Admin Layout */}
          <Route element={<AdminRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin/home" element={<Home />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/profile" element={<Profile />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
