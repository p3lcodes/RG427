import { render, screen } from '@testing-library/react';
import App from '../src/App';

test('renders dashboard link', () => {
  render(<App />);
  expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
});
