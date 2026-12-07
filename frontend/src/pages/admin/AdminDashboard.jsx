import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import DashboardCards from "../../components/admin/dashboard/DashboardCards";
import DashboardCalendar from "../../components/admin/dashboard/DashboardCalendar";
import TodayAgenda from "../../components/admin/dashboard/TodayAgenda";
import RecentCustomers from "../../components/admin/dashboard/RecentCustomers";
import { getToday } from "../../constants/appointments.js";
import { useAppointmentClock } from "../../hooks/useAppointmentClock.js";
import { getAppointmets } from "../../services/appointments";
import { getServices } from "../../services/serviceService";
import { getUsers } from "../../services/userService";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [appointments, setAppointments] = useState(null);
  const [customers, setCustomers] = useState(null);
  const [services, setServices] = useState(null);
  const now = useAppointmentClock();
  const today = getToday(now);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      const [bookings, users, catalog] = await Promise.allSettled([
        getAppointmets(), getUsers(), getServices(),
      ]);
      if (!active) return;

      if (bookings.status === "fulfilled") setAppointments(bookings.value);
      if (users.status === "fulfilled") {
        setCustomers(users.value.filter((user) => user.role === "client"));
      }
      if (catalog.status === "fulfilled") setServices(catalog.value);
      if ([bookings, users, catalog].some(({ status }) => status === "rejected")) {
        toast.error("No se pudieron cargar todos los datos del panel.");
      }
    }

    loadDashboard();
    return () => { active = false; };
  }, []);

  const scheduled = appointments?.filter(({ status }) => !["cancelled", "rejected"].includes(status));
  const todayAppointments = scheduled?.filter(({ date }) => date?.slice(0, 10) === today);

  return (
    <>
      <DashboardCards
        clients={customers?.length}
        todayCount={todayAppointments?.length}
        services={services?.length}
        cancelled={appointments?.filter(({ status }) => status === "cancelled").length}
      />
      <div className="dashboard-main">
        <DashboardCalendar appointments={scheduled ?? []} today={today} />
        <TodayAgenda appointments={todayAppointments ?? []} now={now} />
      </div>
      <RecentCustomers customers={customers ?? []} setCustomers={setCustomers} />
    </>
  );
}

export default AdminDashboard;
