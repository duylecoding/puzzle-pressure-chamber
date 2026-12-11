import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';

describe('Puzzle Pressure Chamber App', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders the flashcard deck, reveals thinking nudge, checks answers, and flips to teaching back', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: /puzzle pressure chamber/i })).toBeInTheDocument();

    // Switch to Counting deck where the first card is open-form ("The Arcane Draft", answer 100)
    await user.click(screen.getByRole('button', { name: 'Counting' }));
    expect(screen.getByRole('heading', { name: 'The Arcane Draft' })).toBeInTheDocument();

    // Open the "How to start" thinking nudge
    await user.click(screen.getByRole('button', { name: /how to start/i }));
    expect(screen.getByLabelText('How to start')).toBeInTheDocument();

    // Try a wrong answer first
    const input = screen.getByLabelText('Your answer');
    await user.type(input, '42');
    await user.click(screen.getByRole('button', { name: 'Check' }));
    expect(screen.getByRole('status')).toHaveTextContent(/not quite/i);

    // Enter the correct answer (100) -> flips card and displays "Solved" + "How to Think About It"
    await user.clear(input);
    await user.type(input, '100');
    await user.click(screen.getByRole('button', { name: 'Check' }));

    expect(screen.getByText('Solved')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /how to think about it/i })).toBeInTheDocument();
    expect(screen.getByText(/pattern to remember/i)).toBeInTheDocument();
  });

  it('saves cards and filters to the Saved pile', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: '☆ Save' }));
    expect(screen.getByRole('button', { name: /saved \(1\)/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /saved \(1\)/i }));
    expect(screen.getByText('Card 1 of 1')).toBeInTheDocument();
  });
});
