import './AppointmentCard.css';

export default function AppointmentCard({ appointment }) {
  const statusMap = {
    agendada: 'appointment-card--scheduled',
    realizada: 'appointment-card--done',
    cancelada: 'appointment-card--cancelled',
  };
  const statusClass = statusMap[appointment.status] || '';

  const dateObj = new Date(appointment.data);
  const dateStr = dateObj.toLocaleDateString('pt-BR');
  const timeStr = dateObj.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`appointment-card ${statusClass}`} data-testid="appointment-card">
      <div className="appointment-card__header">
        <h3 className="appointment-card__specialty">{appointment.especialidade}</h3>
        <span className={`appointment-card__status`}>
          {appointment.status}
        </span>
      </div>
      <p className="appointment-card__doctor">{appointment.medico}</p>
      <div className="appointment-card__details">
        <span>{dateStr} às {timeStr}</span>
        <span>{appointment.local}</span>
      </div>
    </div>
  );
}
