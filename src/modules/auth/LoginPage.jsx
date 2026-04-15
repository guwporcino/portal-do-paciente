import LoginForm from "./LoginForm";
import LoginHeader from "./LoginHeader";
import LoginHint from "./LoginHint";

function LoginPage() {
  return (
    <main className="login-page" id="login-page">
      <div className="login-card">
        <LoginHeader title="Portal do Paciente" brand="Unimed" icon="🏥" />
        <LoginForm />
        <LoginHint number="0089234000012" password="123456" />
      </div>
    </main>
  );
}

export default LoginPage;
