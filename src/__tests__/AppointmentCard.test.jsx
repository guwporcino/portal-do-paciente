import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AppointmentCard from '../components/AppointmentCard/AppointmentCard';

const mockAppointment = {
  id: 1,
  medico: 'Dr. Ricardo Mendes',
  especialidade: 'Cardiologia',
  data: '2026-03-20T10:00:00',
  status: 'agendada',
  local: 'Unimed Centro Clínico - Sala 305',
};

describe('AppointmentCard', () => {
  it('deve renderizar a especialidade da consulta', () => {
    render(<AppointmentCard appointment={mockAppointment} />);
    expect(screen.getByText('Cardiologia')).toBeInTheDocument();
  });

  it('deve renderizar o nome do médico', () => {
    render(<AppointmentCard appointment={mockAppointment} />);
    expect(screen.getByText('Dr. Ricardo Mendes')).toBeInTheDocument();
  });

  it('deve renderizar o status da consulta', () => {
    render(<AppointmentCard appointment={mockAppointment} />);
    expect(screen.getByText('agendada')).toBeInTheDocument();
  });

  it('deve renderizar a localização', () => {
    render(<AppointmentCard appointment={mockAppointment} />);
    expect(
      screen.getByText('Unimed Centro Clínico - Sala 305')
    ).toBeInTheDocument();
  });

  it('deve aplicar a classe correta para consulta agendada', () => {
    render(<AppointmentCard appointment={mockAppointment} />);
    const card = screen.getByTestId('appointment-card');
    expect(card.classList.contains('appointment-card--scheduled')).toBe(true);
  });

  it('deve aplicar a classe correta para consulta realizada', () => {
    const done = { ...mockAppointment, status: 'realizada' };
    render(<AppointmentCard appointment={done} />);
    const card = screen.getByTestId('appointment-card');
    expect(card.classList.contains('appointment-card--done')).toBe(true);
  });
});
