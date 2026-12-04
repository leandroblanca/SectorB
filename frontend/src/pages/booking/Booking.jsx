import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import BookingService from "../../components/booking/BookingService";
import { getServices } from "../../services/serviceService";
import { toast } from "react-toastify";
import NavBar from "../../components/layout/Navbar";
import Footer from "../../components/footer/Footer";
import { getBarber } from "../../services/barberService";
import BookingBarber from "../../components/booking/BookingBarber";
import BookingCalendar from "../../components/booking/BookingCalendar";
import BookingSummary from "../../components/booking/BookingSummary";
import { bookAppointment, getTestDepositStatus } from "../../services/appointments";
import "./Booking.css";

function Booking() {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get("service");
  const returnedDeposit = searchParams.get("test_deposit");
  const [depositStatus, setDepositStatus] = useState(null);
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);

  const [barbers, setBarbers] = useState([]);
  const [selectedBarber, setSelectedBarber] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [availabilityRevision, setAvailabilityRevision] = useState(0);
  const submissionPending = useRef(false);
  useEffect(() => {
    if (!returnedDeposit || !/^[a-f0-9]{24}$/i.test(returnedDeposit)) return;
    const controller = new AbortController();
    let retry;

    async function checkDeposit() {
      try {
        const state = await getTestDepositStatus(returnedDeposit, controller.signal);
        setDepositStatus(state);
        if (state === "pending") retry = setTimeout(checkDeposit, 5000);
      } catch {
        if (controller.signal.aborted) return;
        setDepositStatus("unavailable");
      }
    }

    checkDeposit();
    return () => {
      controller.abort();
      clearTimeout(retry);
    };
  }, [returnedDeposit]);
  useEffect(() => {
    async function loadServices() {
      try {
        const data = await getServices();
        const availableServices = data.filter((service) => service.active !== false);
        setServices(availableServices);
        if (requestedService) {
          const service = availableServices.find((item) => item._id === requestedService);
          if (service) setSelectedService(service);
          else toast.error("Ese servicio ya no está disponible", { toastId: "servicio-no-disponible" });
        }
      } catch {
        toast.error("No se pudieron cargar los servicios", { toastId: "servicios" });
      }
    }
    async function loadBarber() {
      try {
        const data = await getBarber();
        setBarbers(data.filter((barber) => barber.active !== false));
      } catch {
        toast.error("No se pudieron cargar los barberos", { toastId: "barberos" });
      }
    }
    loadServices();
    loadBarber();
  }, [requestedService]);
  function handleSelectDate(date) {
    setSelectedDate(date);
    setSelectedTime("");
  }

  function handleSelectBarber(barber) {
    setSelectedBarber(barber);
    setSelectedTime("");
  }

  async function handleConfirm(notes) {
    if (submissionPending.current) return false;

    submissionPending.current = true;
    setSubmitting(true);
    try {
      const { appointment, checkoutUrl } = await bookAppointment({
        service: selectedService._id,
        barber: selectedBarber._id,
        date: selectedDate,
        time: selectedTime,
        notes,
      });
      if (appointment) {
        setSelectedTime("");
        setAvailabilityRevision((revision) => revision + 1);
        toast.success("Turno solicitado. Quedó pendiente de confirmación.");
        return true;
      }
      const url = new URL(checkoutUrl);
      if (url.protocol !== "https:" || url.hostname !== "www.mercadopago.com.ar" ||
          !url.searchParams.get("order_id")?.startsWith("ORDTST")) {
        throw new Error("Checkout de prueba inválido");
      }
      window.location.assign(url.href);
      return false;
    } catch (error) {
      if (error.response?.status === 409) {
        setSelectedTime("");
        setAvailabilityRevision((revision) => revision + 1);
      }
      toast.error(error.response?.data?.message || "No se pudo confirmar el turno");
      return false;
    } finally {
      submissionPending.current = false;
      setSubmitting(false);
    }
  }

  return (
    <>
      <NavBar />

      <main className="booking-page">
        <div className="booking-container">
          <header className="booking-header">
            <span className="booking-subtitle">RESERVA EXCLUSIVA</span>

            <h1>
              Reservá tu turno en <span>SectorB.</span>
            </h1>

            <p>
              Seleccioná tu servicio, tu barbero de preferencia y el horario
              ideal.
            </p>
          </header>

          <div className="booking-layout">
            <div className="booking-steps" inert={submitting}>
              <BookingService
                services={services}
                selectedService={selectedService}
                onSelectService={setSelectedService}
              />

              <BookingBarber
                barbers={barbers}
                selectedBarber={selectedBarber}
                onSelectedBarber={handleSelectBarber}
              />
              <BookingCalendar
                selectedBarber={selectedBarber}
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                onSelectDate={handleSelectDate}
                onSelectTime={setSelectedTime}
                availabilityRevision={availabilityRevision}
              />
            </div>
            <BookingSummary
              service={selectedService}
              barber={selectedBarber}
              date={selectedDate}
              time={selectedTime}
              submitting={submitting}
              onConfirm={handleConfirm}
              depositStatus={returnedDeposit ? depositStatus : null}
            />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Booking;
