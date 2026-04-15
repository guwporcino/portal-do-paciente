import { useState, useEffect } from 'react';
import { usePaciente } from '../../contexts/PacienteContext';
import AppointmentCard from '../../components/AppointmentCard/AppointmentCard';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import './ConsultasPage.css';

function ConsultasPage() {
  const { paciente, getConsultas } = usePaciente();
  const [consultas, setConsultas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchConsultas = async () => {
      try {
        const data = await getConsultas(paciente.id);
        setConsultas(data);
      } catch (err) {
        setError(err.message || 'Erro ao buscar consultas.');
      } finally {
        setLoading(false);
      }
    };

    fetchConsultas();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="consultas__error">{error}</div>;

  const agendadas = consultas.filter((c) => c.status === 'agendada');
  const realizadas = consultas.filter((c) => c.status === 'realizada');
  const canceladas = consultas.filter((c) => c.status === 'cancelada');

  return (
    <div className="consultas">
      <h2 className="consultas__title">Consultas</h2>

      {agendadas.length > 0 && (
        <section className="consultas__section">
          <h3 className="consultas__section-title">Agendadas</h3>
          <div className="consultas__list">
            {agendadas.map((c) => (
              <AppointmentCard key={c.id} appointment={c} />
            ))}
          </div>
        </section>
      )}

      {realizadas.length > 0 && (
        <section className="consultas__section">
          <h3 className="consultas__section-title">Realizadas</h3>
          <div className="consultas__list">
            {realizadas.map((c) => (
              <AppointmentCard key={c.id} appointment={c} />
            ))}
          </div>
        </section>
      )}

      {canceladas.length > 0 && (
        <section className="consultas__section">
          <h3 className="consultas__section-title">Canceladas</h3>
          <div className="consultas__list">
            {canceladas.map((c) => (
              <AppointmentCard key={c.id} appointment={c} />
            ))}
          </div>
        </section>
      )}

      {consultas.length === 0 && (
        <p className="consultas__empty">Nenhuma consulta encontrada.</p>
      )}
    </div>
  );
}

export default ConsultasPage;
