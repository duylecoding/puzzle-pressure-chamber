import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Scratchpad } from './Scratchpad';

describe('Scratchpad', () => {
  it('supports typing notes, inserting math symbols, clearing, and per-card separation', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Scratchpad cardId="st-01" />);

    const textarea = screen.getByLabelText('Scrap paper notes');
    await user.type(textarea, '12 ');
    await user.click(screen.getByRole('button', { name: '×' }));
    await user.type(textarea, '8');
    expect(textarea).toHaveValue('12 ×8');

    // Switching cards gives a clean sheet while remembering the previous card's notes
    rerender(<Scratchpad cardId="st-02" />);
    expect(screen.getByLabelText('Scrap paper notes')).toHaveValue('');

    rerender(<Scratchpad cardId="st-01" />);
    expect(screen.getByLabelText('Scrap paper notes')).toHaveValue('12 ×8');

    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getByLabelText('Scrap paper notes')).toHaveValue('');
  });

  it('switches between Notes and Sketch modes', async () => {
    const user = userEvent.setup();
    render(<Scratchpad cardId="st-01" />);

    await user.click(screen.getByRole('tab', { name: 'Sketch' }));
    expect(screen.getByLabelText('Freehand scrap sketch pad')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Notes' }));
    expect(screen.getByLabelText('Scrap paper notes')).toBeInTheDocument();
  });
});
