import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('Sélectionner un thème et de gérer les tâches', () => {
  localStorage.clear();
  Object.defineProperty(global.crypto, 'randomUUID', { configurable: true, value: () => 'test-task' });
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Afficher les thèmes' }));
  fireEvent.click(screen.getByRole('button', { name: 'Dark' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  fireEvent.change(screen.getByRole('textbox', { name: 'Email' }), { target: { value: 'demo@example.com' } });
  fireEvent.change(screen.getByLabelText('Mot de passe fictif'), { target: { value: 'demo' } });
  fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }));
  fireEvent.change(screen.getByPlaceholderText('Nouvelle tâche'), { target: { value: 'Réviser React' } });
  fireEvent.click(screen.getByRole('button', { name: 'Ajouter' }));
  expect(screen.getByText('Réviser React')).toBeInTheDocument();
  expect(localStorage.getItem('todo-v2-demo-tasks')).toContain('Réviser React');
  fireEvent.click(screen.getByRole('button', { name: 'Supprimer' }));
  expect(screen.queryByText('Réviser React')).not.toBeInTheDocument();
});
