import { createContext, useContext, useState } from 'react';

import { post, get } from '../services/api';

const PacienteContext = createContext(null);

export const PacienteProvider = ({ children }) => {
  const [paciente, setPaciente] = useState(null);
  const [error, setError] = useState(null);

  const login = async (carteirinha, senha) => {
    setError(null);
    try {
      const data = await post('/login', { carteirinha, senha });
      setPaciente(data);
    } catch (err) {
      setError('Falha no login. Verifique suas credenciais e tente novamente.');
    }
  };

  const logout = () => {
    setPaciente(null);
  };

  const getConsultas = async (pacienteId) => {
    return await get(`/consultas?pacienteId=${pacienteId}`);
  };

  const getExames = async (pacienteId) => {
    return await get(`/exames?pacienteId=${pacienteId}`);
  };

  const getPaciente = async (pacienteId) => {
    return await get(`/paciente/${pacienteId}`);
  };

  return (
    <PacienteContext.Provider value={{ paciente, login, logout, error, getConsultas, getExames, getPaciente }}>
      {children}
    </PacienteContext.Provider>
  );
};

export const usePaciente = () => {
  const context = useContext(PacienteContext);
  if (!context) {
    throw new Error('usePaciente deve ser usado dentro de um PacienteProvider');
  }
  return context;
};
