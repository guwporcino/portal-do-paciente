# 🏥 Portal do Paciente — Unimed

Portal web para pacientes acompanharem suas consultas, exames e dados do plano de saúde. Desenvolvido em **React.js** com tema visual da **Unimed Campinas**.

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.4-646CFF?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-2.1-6E9F18?logo=vitest&logoColor=white)

---

## 📸 Funcionalidades

- **Login** com carteirinha e senha via API REST
- **Dashboard** com resumo do paciente: dados do plano, próxima consulta, exames e consultas recentes
- **Consultas** — listagem por status (agendadas, realizadas, canceladas)
- **Exames** — listagem por status (agendados, aguardando resultado, resultados disponíveis)
- **Agendamento** — página para futuro agendamento de consultas
- **Navbar** horizontal com navegação via `react-router-dom`
- **Tema visual** Unimed Campinas (paleta verde, CSS custom properties)
- **Testes unitários** com Vitest e Testing Library

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| [React 18](https://react.dev/) | Biblioteca de UI |
| [Vite](https://vitejs.dev/) | Bundler e dev server |
| [react-router-dom v6](https://reactrouter.com/) | Roteamento SPA |
| [axios](https://axios-http.com/) | Requisições HTTP |
| [Vitest](https://vitest.dev/) | Testes unitários |
| [@testing-library/react](https://testing-library.com/) | Testes de componentes |

---

## 📁 Estrutura do Projeto

```
portal-do-paciente/
├── public/
│   └── assets/
│       └── unimed-logo.svg
├── src/
│   ├── components/
│   │   ├── AppointmentCard/    # Card de consulta
│   │   ├── ExamCard/           # Card de exame
│   │   ├── InputField.jsx      # Input reutilizável
│   │   ├── LoadingSpinner/     # Spinner de carregamento
│   │   ├── MainLayout/         # Layout principal com Outlet
│   │   └── Navbar/             # Barra de navegação horizontal
│   ├── contexts/
│   │   └── PacienteContext.jsx  # Context + Provider + usePaciente hook
│   ├── modules/
│   │   ├── auth/               # LoginPage, LoginHeader, LoginForm, LoginHint
│   │   ├── dashboard/          # DashboardPage
│   │   ├── consultas/          # ConsultasPage
│   │   ├── exames/             # ExamesPage
│   │   └── agendamento/        # AgendamentoPage
│   ├── services/
│   │   └── api.js              # Helpers axios (get, post)
│   ├── __tests__/              # Testes unitários
│   ├── App.jsx                 # Rotas e Provider
│   ├── App.css                 # Estilos da página de login
│   ├── main.jsx                # Entry point
│   └── index.css               # Estilos globais e variáveis CSS
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18+
- npm

### Instalação

```bash
git clone https://github.com/guwporcino/portal-do-paciente.git
cd portal-do-paciente
npm install
```

### Configurar variáveis de ambiente

Copie o arquivo de exemplo e ajuste se necessário:

```bash
cp .env.example .env
```

O `.env` já vem configurado com a URL da API:

```
VITE_API_URL=https://portal-unimed-fake-api.onrender.com
```

### Rodar em desenvolvimento

```bash
npm run dev
```

Acesse: **http://localhost:5173**

### Credenciais de teste

| Campo | Valor |
|---|---|
| Carteirinha | `0089234000012` |
| Senha | `123456` |

### Rodar testes

```bash
npm test        # modo watch
npm run test:run  # execução única
```

### Build de produção

```bash
npm run build
npm run preview
```

---

## 🔌 API

O projeto consome a API fake hospedada no Render:

| Método | Endpoint | Descrição |
|---|---|---|
| `POST` | `/login` | Autenticação com `{ carteirinha, senha }` |
| `GET` | `/paciente/:id` | Dados do paciente |
| `GET` | `/consultas?pacienteId=:id` | Consultas do paciente |
| `GET` | `/exames?pacienteId=:id` | Exames do paciente |

---

## ✅ Testes

17 testes em 3 arquivos:

- **Navbar** — título, nome do usuário, botão sair, links de navegação
- **AppointmentCard** — especialidade, médico, status, local, classes CSS
- **ExamCard** — nome do exame, data, status, resultado, classes CSS

---

## 📚 Créditos

Projeto desenvolvido como parte do treinamento de **React.js** ministrado pelo professor **[Diego Pinho](https://github.com/diegopinho)**. O curso abordou desde os fundamentos do React (componentes, props, estado, hooks) até tópicos avançados como Context API, custom hooks, roteamento com react-router-dom, consumo de APIs com axios e variáveis de ambiente com Vite.

---

## 📄 Licença

Projeto acadêmico para fins de aprendizado.
