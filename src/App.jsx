import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from './modules/auth/LoginPage';
import MainLayout from './components/MainLayout/MainLayout';
import DashboardPage from './modules/dashboard/DashboardPage';
import ConsultasPage from './modules/consultas/ConsultasPage';
import ExamesPage from './modules/exames/ExamesPage';
import AgendamentoPage from './modules/agendamento/AgendamentoPage';

import { PacienteProvider, usePaciente } from './contexts/PacienteContext';
import './App.css';

function AppRoutes() {
  const { paciente } = usePaciente();

  return (
    <Routes>
      <Route
        path="/login"
        element={!paciente ? <LoginPage /> : <Navigate to="/" />}
      />

      <Route
        element={paciente ? <MainLayout /> : <Navigate to="/login" />}
      >
        <Route path="/" element={<DashboardPage />} />
        <Route path="/consultas" element={<ConsultasPage />} />
        <Route path="/exames" element={<ExamesPage />} />
        <Route path="/agendamento" element={<AgendamentoPage />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <PacienteProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </PacienteProvider>
  );
}

export default App;
