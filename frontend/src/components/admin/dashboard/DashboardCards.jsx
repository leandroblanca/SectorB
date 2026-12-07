import "./DashboardCards.css";

function DashboardCards({ clients, todayCount, services, cancelled }) {
  const metrics = [
    ["Clientes", clients],
    ["Turnos hoy", todayCount],
    ["Servicios", services],
    ["Cancelados", cancelled],
  ];

  return (
    <section className="dashboard-card">
      {metrics.map(([label, value]) => (
        <div className="dashboard-cards" key={label}>
          <span>{label}</span>
          <strong>{value ?? "?"}</strong>
        </div>
      ))}
    </section>
  );
}

export default DashboardCards;
