import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { usePaciente } from "../../contexts/PacienteContext";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import './DashboardPage.css';

function DashboardPage() {
  const { paciente, getConsultas, getExames, getPaciente } = usePaciente();

  const [dadosPaciente, setDadosPaciente] = useState(null);
  const [exames, setExames] = useState([]);
  const [consultas, setConsultas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pacienteData, examesData, consultasData] = await Promise.all([
          getPaciente(paciente.id),
          getExames(paciente.id),
          getConsultas(paciente.id),
        ]);
        setDadosPaciente(pacienteData);
        setExames(examesData);
        setConsultas(consultasData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  const primeiroNome = paciente?.nome?.split(" ")[0];
  const proximaConsulta = consultas.find((c) => c.status === "agendada");
  const resultadosDisponiveis = exames.filter((e) => e.status === "resultado_disponivel").length;
  const aguardandoResultado = exames.filter((e) => e.status === "aguardando_resultado").length;

  return (
    <div className="dashboard">
      <div className="dashboard__greeting">
        <h1>Olá, {primeiroNome}!</h1>
        <p>Aqui está um resumo das suas informações</p>
      </div>

      {dadosPaciente && (
        <div className="dashboard__card dashboard__card--full">
          <h3 className="dashboard__card-title">Dados do Plano</h3>
          <div className="dashboard__plan-info">
            <p><strong>Plano:</strong> {dadosPaciente.plano}</p>
            <p><strong>Carteirinha:</strong> {dadosPaciente.carteirinha}</p>
            <p><strong>Email:</strong> {dadosPaciente.email}</p>
            <p><strong>Telefone:</strong> {dadosPaciente.telefone}</p>
          </div>
        </div>
      )}

      <div className="dashboard__cards-row">
        <div className="dashboard__card">
          <h3 className="dashboard__card-title">Próxima Consulta</h3>
          {proximaConsulta ? (
            <div className="dashboard__next-appointment">
              <p className="dashboard__next-specialty">{proximaConsulta.especialidade}</p>
              <p>{proximaConsulta.medico}</p>
              <p>{proximaConsulta.data}</p>
              <p className="dashboard__next-location">{proximaConsulta.local}</p>
            </div>
          ) : (
            <p className="dashboard__empty-text">Nenhuma consulta agendada</p>
          )}
        </div>

        <div className="dashboard__card">
          <h3 className="dashboard__card-title">Exames</h3>
          <div className="dashboard__exams-summary">
            <div className="dashboard__exam-stat">
              <span className="dashboard__exam-number">{resultadosDisponiveis}</span>
              <span className="dashboard__exam-label">Resultados disponíveis</span>
            </div>
            <div className="dashboard__exam-stat">
              <span className="dashboard__exam-number">{aguardandoResultado}</span>
              <span className="dashboard__exam-label">Aguardando resultado</span>
            </div>
          </div>
        </div>

        <div className="dashboard__card">
          <h3 className="dashboard__card-title">Agendar Consulta</h3>
          <Link to="/agendamento" className="dashboard__schedule-link">
            Clique para agendar uma nova consulta
          </Link>
        </div>
      </div>

      {consultas && consultas.length > 0 && (
        <div className="dashboard__card dashboard__card--full dashboard__recent">
          <h3 className="dashboard__card-title">Consultas Recentes</h3>
          <div className="dashboard__recent-list">
            {consultas.slice(0, 3).map((consulta) => (
              <div key={consulta.id} className="dashboard__recent-item">
                <div className="dashboard__recent-info">
                  <strong>{consulta.especialidade}</strong>
                  <span> — {consulta.medico}</span>
                </div>
                <div className="dashboard__recent-meta">
                  <span className="dashboard__recent-date">{consulta.data}</span>
                  <span className={`dashboard__recent-status dashboard__recent-status--${consulta.status}`}>
                    {consulta.status === 'agendada' ? 'Agendada' : consulta.status === 'realizada' ? 'Realizada' : consulta.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default DashboardPage;
