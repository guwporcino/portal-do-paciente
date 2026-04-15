import './ExamCard.css';

export default function ExamCard({ exam }) {
  const hasResult = exam.status === 'resultado_disponivel';
  const statusClass = hasResult ? 'exam-card--result' : 'exam-card--pending';

  const statusLabel = {
    agendado: 'Agendado',
    aguardando_resultado: 'Aguardando resultado',
    resultado_disponivel: 'Resultado disponível',
  };

  return (
    <div className={`exam-card ${statusClass}`} data-testid="exam-card">
      <div className="exam-card__header">
        <h3 className="exam-card__name">{exam.tipo}</h3>
        <span className="exam-card__status">{statusLabel[exam.status] || exam.status}</span>
      </div>
      <div className="exam-card__details">
        <span>
          {new Date(exam.data + 'T00:00:00').toLocaleDateString('pt-BR')}
        </span>
      </div>
      {hasResult && exam.resultado && (
        <div className="exam-card__result">
          <strong>Resultado:</strong> <a href={exam.resultado} target="_blank" rel="noopener noreferrer">Visualizar PDF</a>
        </div>
      )}
    </div>
  );
}
