import "./App.css";
import { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import Home from "./pages/Home.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import ServiceAdmin from "./pages/admin-service/AdminService.jsx";
import AdminLayout from "./pages/admin/AdminLayout.jsx";
import AppointementsAdmin from "./pages/admin-appointments/Appointments.jsx";
import ClientsAdmin from "./pages/admin-client/ClientAdmin.jsx";
import ProfileAdmin from "./pages/admin-profile/ProfileAdmin.jsx"
import Booking from "./pages/booking/Booking.jsx"
import Profile from "./pages/profile/Profile.jsx";
import About from "./pages/about/About.jsx";
import Contact from "./pages/contact/Contact.jsx";
import NotFound from "./pages/not-found/NotFound.jsx";

function App() {
  const { key, hash } = useLocation();

  useLayoutEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [key, hash]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
        <Route index element={<AdminDashboard />} />
        <Route path="services" element={<ServiceAdmin />} />
        <Route path="appointments" element={<AppointementsAdmin />} />
        <Route path="clients" element={<ClientsAdmin />} />
        <Route path="profile" element={<ProfileAdmin />} />
        </Route>

        <Route
          path="/home"
          element={
            <ProtectedRoute allowedRoles={["client"]}>
              <Home />
            </ProtectedRoute>
          }
        />
         <Route
        path="/book-appointment"
        element={
          <ProtectedRoute allowedRoles={["client"]}>
            <Booking/>
          </ProtectedRoute>
        }/>
        <Route path="/profile" element={
          <ProtectedRoute allowedRoles={["client"]}>
            <Profile />
          </ProtectedRoute>
        } />
        <Route path="/nosotros" element={
          <ProtectedRoute allowedRoles={["client"]}>
            <About />
          </ProtectedRoute>
        } />
        <Route path="/contacto" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
    </>
  );
}

export default App;
