import "./TodayAgenda.css";
import { useNavigate } from "react-router-dom";
import { isVisibleAppointment } from "../../../constants/appointments.js";

function TodayAgenda({ appointments, now }) {
    const navigate = useNavigate();
    const todayAppointments = appointments
        .filter((appointment) => isVisibleAppointment(appointment, now))
        .sort((a, b) => a.time.localeCompare(b.time));

    return (
        <section className="today-agenda">
            <div className="agenda-header">
                <h2>
                    Agenda de hoy
                </h2>
                <button
                onClick={() => navigate("/admin/appointments")}>
                    VER TODOS
                    </button>
            </div>
            <div className="appointments">
                    {todayAppointments.length > 0 ? (
                        todayAppointments.map((appointment, index) => (
                            <div className={`appointment ${index === 0 ? "appointment-active" : ""}`}
                            key={appointment._id}>
                                <span className="appointment-time">
                                    {appointment.time}
                                </span>
                                <h3>
                                    {appointment.client?.name} {appointment.client?.lastname}
                                </h3>
                                <p>{appointment.service?.title}</p>
                            </div>
                        )) 
                    ) : (
                        <p>No hay turnos programados para hoy.</p>
                    )
                    }
            </div>
            <button className="new-appointment"
            onClick={() => navigate("/admin/appointments")}>
                + Nuevo turno
            </button>

        </section>
    )
}

export default TodayAgenda;
