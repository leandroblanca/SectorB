export const APPOINTMENT_DURATION = 60;

export function isSunday(date) {
  return new Date(`${date}T00:00:00Z`).getUTCDay() === 0;
}

export function getToday(now = Date.now()) {
  return new Date(now).toLocaleDateString("sv-SE", {
    timeZone: "America/Argentina/Buenos_Aires",
  });
}

export function appointmentTime(appointment) {
  const date = appointment.date?.slice(0, 10);
  return new Date(`${date}T${appointment.time}:00-03:00`).getTime();
}

export function isVisibleAppointment(appointment, now) {
  return !["pending", "confirmed"].includes(appointment.status) ||
    !(appointmentTime(appointment) < now);
}
