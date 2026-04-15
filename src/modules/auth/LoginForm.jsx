import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { usePaciente } from "../../contexts/PacienteContext";
import InputField from "../../components/InputField";

function LoginForm() {
  const [carteirinha, setCarteirinha] = useState("");
  const [senha, setSenha] = useState("");
  const [localError, setLocalError] = useState("");
  const { login, error } = usePaciente();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");

    if (!carteirinha || !senha) {
      setLocalError("Preencha todos os campos.");
      return;
    }

    await login(carteirinha, senha);
  };

  const displayError = localError || error;

  return (
    <form onSubmit={handleSubmit} className="login-form" id="login-form">
      <InputField
        id="carteirinha"
        type="text"
        placeholder="Digite sua carteirinha"
        label="Carteirinha"
        value={carteirinha}
        onChange={(e) => setCarteirinha(e.target.value)}
      />

      <InputField
        id="senha"
        type="password"
        placeholder="Digite sua senha"
        label="Senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />

      {displayError && <div className="error-message" id="login-error">{displayError}</div>}

      <button type="submit" className="btn-primary">Entrar</button>
    </form>
  );
}

export default LoginForm;
