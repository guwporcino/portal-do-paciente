function LoginHint({ number = "0089234000012", password = "123456" }) {
  return (
    <p className="login-hint">
      Carteirinha: <strong>{number}</strong> | Senha: <strong>{password}</strong>
    </p>
  );
}

export default LoginHint;
