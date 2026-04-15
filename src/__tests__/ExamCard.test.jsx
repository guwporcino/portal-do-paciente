import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ExamCard from '../components/ExamCard/ExamCard';

const mockExamPending = {
  id: 4,
  tipo: 'Eletrocardiograma',
  data: '2026-03-18',
  status: 'agendado',
  resultado: null,
};

const mockExamWithResult = {
  id: 1,
  tipo: 'Hemograma Completo',
  data: '2026-03-08',
  status: 'resultado_disponivel',
  resultado: '/resultados/hemograma-2026-03.pdf',
};

describe('ExamCard', () => {
  it('deve renderizar o nome do exame', () => {
    render(<ExamCard exam={mockExamPending} />);
    expect(screen.getByText('Eletrocardiograma')).toBeInTheDocument();
  });

  it('deve renderizar a data do exame', () => {
    render(<ExamCard exam={mockExamPending} />);
    expect(screen.getByText('18/03/2026')).toBeInTheDocument();
  });

  it('deve renderizar o status do exame', () => {
    render(<ExamCard exam={mockExamPending} />);
    expect(screen.getByText('Agendado')).toBeInTheDocument();
  });

  it('não deve exibir resultado para exame pendente', () => {
    render(<ExamCard exam={mockExamPending} />);
    expect(screen.queryByText(/Resultado:/)).not.toBeInTheDocument();
  });

  it('deve exibir link de resultado quando disponível', () => {
    render(<ExamCard exam={mockExamWithResult} />);
    expect(screen.getByText('Visualizar PDF')).toBeInTheDocument();
  });

  it('deve aplicar classe correta para exame pendente', () => {
    render(<ExamCard exam={mockExamPending} />);
    const card = screen.getByTestId('exam-card');
    expect(card.classList.contains('exam-card--pending')).toBe(true);
  });

  it('deve aplicar classe correta para exame com resultado', () => {
    render(<ExamCard exam={mockExamWithResult} />);
    const card = screen.getByTestId('exam-card');
    expect(card.classList.contains('exam-card--result')).toBe(true);
  });
});
