import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';

describe('Puzzle Pressure Chamber App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, '', '/');
  });

  it('loads a specific card via ?card= URL, reveals nudge, checks answers, and flips to teaching back', async () => {
    window.history.replaceState({}, '', '/?card=cm-01');
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: /puzzle pressure chamber/i })).toBeInTheDocument();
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

  it('loads a seeded procedural card directly via ?card=gen:... URL', () => {
    window.history.replaceState({}, '', '/?card=gen:unique-nim:771234');
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Unique-Move Nim' })).toBeInTheDocument();
  });

  it('reproduces the exact deck seed from ?seed= URL and saves cards to the Saved pile', async () => {
    window.history.replaceState({}, '', '/?seed=482913');
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('button', { name: 'Share Set #482913' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '☆ Save' }));
    expect(screen.getByRole('button', { name: /saved \(1\)/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /saved \(1\)/i }));
    expect(screen.getByText('Card 1 of 1')).toBeInTheDocument();
  });

  it('loads the Daily 5 challenge via ?daily= URL and tracks per-problem status', async () => {
    window.history.replaceState({}, '', '/?daily=2026-12-11');
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText('Daily 5 · 2026-12-11')).toBeInTheDocument();
    expect(screen.getByText('Score: 0/5')).toBeInTheDocument();

    // Flipping card 1 without solving marks slot 1 as revealed
    await user.click(screen.getByRole('button', { name: /flip card/i }));
    expect(screen.getByRole('tab', { name: 'Problem 1: revealed' })).toBeInTheDocument();
    expect(screen.getByText('Score: 0/5')).toBeInTheDocument();
  });
});
