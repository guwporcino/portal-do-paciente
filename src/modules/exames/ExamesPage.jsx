import { useState, useEffect } from 'react';
import { usePaciente } from '../../contexts/PacienteContext';
import ExamCard from '../../components/ExamCard/ExamCard';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import './ExamesPage.css';

function ExamesPage() {
  const { paciente, getExames } = usePaciente();
  const [exames, setExames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchExames = async () => {
      try {
        const data = await getExames(paciente.id);
        setExames(data);
      } catch (err) {
        setError(err.message || 'Erro ao buscar exames.');
      } finally {
        setLoading(false);
      }
    };

    fetchExames();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="exames__error">{error}</div>;

  const agendados = exames.filter((e) => e.status === 'agendado');
  const aguardando = exames.filter((e) => e.status === 'aguardando_resultado');
  const disponiveis = exames.filter((e) => e.status === 'resultado_disponivel');

  return (
    <div className="exames">
      <h2 className="exames__title">Exames</h2>

      {agendados.length > 0 && (
        <section className="exames__section">
          <h3 className="exames__section-title">Agendados</h3>
          <div className="exames__list">
            {agendados.map((e) => (
              <ExamCard key={e.id} exam={e} />
            ))}
          </div>
        </section>
      )}

      {aguardando.length > 0 && (
        <section className="exames__section">
          <h3 className="exames__section-title">Aguardando Resultado</h3>
          <div className="exames__list">
            {aguardando.map((e) => (
              <ExamCard key={e.id} exam={e} />
            ))}
          </div>
        </section>
      )}

      {disponiveis.length > 0 && (
        <section className="exames__section">
          <h3 className="exames__section-title">Resultados Disponíveis</h3>
          <div className="exames__list">
            {disponiveis.map((e) => (
              <ExamCard key={e.id} exam={e} />
            ))}
          </div>
        </section>
      )}

      {exames.length === 0 && (
        <p className="exames__empty">Nenhum exame encontrado.</p>
      )}
    </div>
  );
}

export default ExamesPage;
