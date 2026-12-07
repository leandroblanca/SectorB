import { FiCalendar, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useState } from "react";
import "./DashboardCalendar.css";
const DAILY_CAPACITY = 20;

function DashboardCalendar({ appointments, today }) {
  const [year, month, day] = today.split("-").map(Number);
  const [currentDate, setCurrentDate] = useState(() => new Date(year, month - 1, day));
  const [selectedDate, setSelectedDate] = useState(() => new Date(year, month - 1, day));

  const appointmentsByDate = new Map();
  for (const { date } of appointments) {
    const key = date?.slice(0, 10);
    appointmentsByDate.set(key, (appointmentsByDate.get(key) ?? 0) + 1);
  }

  function getDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function getAppointmentsCount(date) {
    return appointmentsByDate.get(getDateKey(date)) ?? 0;
  }

  function previousMonth() {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1),
    );
  }
  function nextMonth() {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1),
    );
  }
  const firstDay = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1,
  );
  const totalDays = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0,
  ).getDate();

  const startingDay = (firstDay.getDay() + 6) % 7;

  const days = [
    ...Array(startingDay).fill(null),
    ...Array.from({ length: totalDays }, (_, index) => index + 1),
  ];
  const monthName = new Intl.DateTimeFormat("es-AR", {
    month: "long",
    year: "numeric",
  }).format(currentDate);

  const selectedCount = getAppointmentsCount(selectedDate);
  const selectDateName = new Intl.DateTimeFormat("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(selectedDate);

  return (
    <section className="dashboard-calendar">
      <div className="calendar-header">
        <h2><FiCalendar className="ui-icon" aria-hidden="true" /> Calendario</h2>
        <div className="calendar-controls">
          <button onClick={previousMonth} aria-label="Mes anterior">
            <FiChevronLeft className="ui-icon" aria-hidden="true" />
          </button>
          <span>{monthName}</span>
          <button onClick={nextMonth} aria-label="Mes siguiente">
            <FiChevronRight className="ui-icon" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="calendar-weekdays">
        <span>LUN</span>
        <span>MAR</span>
        <span>MIE</span>
        <span>JUE</span>
        <span>VIE</span>
        <span>SAB</span>
        <span>DOM</span>
      </div>
      <div className="calendar-grid">
        {days.map((day, index) => {
          if (!day) {
            return <div className="calendar-day empty" key={index} />;
          }
          const date = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            day,
          );
          const count = getAppointmentsCount(date);
          const isToday = getDateKey(date) === today;

          const isSelected = getDateKey(date) === getDateKey(selectedDate);
          return (
            <button
              key={day}
              className={`calendar-day
                ${isToday ? "today" : ""}
                ${isSelected ? "selected" : ""}
                ${count >= DAILY_CAPACITY ? "calendar-day-full" : ""}
                `}
              onClick={() => setSelectedDate(date)}
            >
              <span>{day}</span>
              {count > 0 && (
                <div className="calendar-day-info">
                  <span>{count}/{DAILY_CAPACITY}</span>

                  {count >= DAILY_CAPACITY && <small>COMPLETO</small>}

                  {count < DAILY_CAPACITY && <span className="calendar-dot" />}
                </div>
              )}
            </button>
          );
        })}
      </div>
      <div className="calendar-selected-info">
        <h3>{selectDateName}</h3>
        <p>{selectedCount} de {DAILY_CAPACITY} Turnos Ocupados</p>
        <div className="calendar-capacity">
          <div
            className="calendar-capacity-fill"
            style={{
              width: `${Math.min((selectedCount / DAILY_CAPACITY) * 100, 100)}%`,
            }}
          />
        </div>
        {selectedCount >= DAILY_CAPACITY ? (
          <span className="calendar-full-message">Día completo</span>
        ) : (
          <span className="calendar-available-message">
            {DAILY_CAPACITY - selectedCount} turnos disponibles
          </span>
        )}
      </div>
    </section>
  );
}

export default DashboardCalendar;
