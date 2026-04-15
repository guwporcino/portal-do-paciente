import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';

vi.mock('../contexts/PacienteContext', () => ({
  usePaciente: () => ({
    paciente: { nome: 'Maria Silva Santos' },
    logout: vi.fn(),
  }),
}));

function renderWithRouter(ui) {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
}

describe('Navbar', () => {
  it('deve renderizar o título do portal', () => {
    renderWithRouter(<Navbar />);
    expect(screen.getByText('Portal do Paciente')).toBeInTheDocument();
  });

  it('deve exibir o nome do usuário logado', () => {
    renderWithRouter(<Navbar />);
    expect(screen.getByText('Maria Silva Santos')).toBeInTheDocument();
  });

  it('deve renderizar o botão de sair', () => {
    renderWithRouter(<Navbar />);
    expect(screen.getByText('Sair')).toBeInTheDocument();
  });

  it('deve renderizar os links de navegação', () => {
    renderWithRouter(<Navbar />);
    expect(screen.getByText('Início')).toBeInTheDocument();
    expect(screen.getByText('Consultas')).toBeInTheDocument();
    expect(screen.getByText('Exames')).toBeInTheDocument();
    expect(screen.getByText('Agendamento')).toBeInTheDocument();
  });
});
