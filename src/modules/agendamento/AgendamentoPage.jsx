import './AgendamentoPage.css';

function AgendamentoPage() {
  return (
    <div className="agendamento">
      <h2 className="agendamento__title">Agendamento</h2>
      <div className="agendamento__card">
        <p className="agendamento__text">
          Em breve você poderá agendar suas consultas diretamente por aqui.
        </p>
        <p className="agendamento__hint">
          Por enquanto, entre em contato pelo telefone <strong>(19) 3123-4567</strong> para agendar.
        </p>
      </div>
    </div>
  );
}

export default AgendamentoPage;
