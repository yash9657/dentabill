import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ClaimsBoard } from './claims-board.js';
import { LiveCall } from './live-call.js';

function renderCall(): void {
  render(<LiveCall title="Title" lede="Lede" actions={<a href="/sign-up">Start</a>} />);
}

describe('<LiveCall />', () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined);
    vi.stubGlobal('scrollTo', vi.fn());
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('renders the headline and the whole transcript without WebGL', () => {
    renderCall();
    expect(screen.getByRole('heading', { level: 1, name: 'Title' })).toBeVisible();
    expect(
      screen.getByRole('heading', { name: 'Transcript of the example call' }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(12);
  });

  it('plays the call, moves focus to the stop control and stops again', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    const user = userEvent.setup();
    renderCall();
    await user.click(screen.getByRole('button', { name: 'Hear it make a call' }));
    expect(play).toHaveBeenCalledOnce();
    const stop = await screen.findByRole('button', { name: 'Stop the call' });
    await waitFor(() => {
      expect(stop).toHaveFocus();
    });
    await user.click(stop);
    expect(screen.queryByRole('button', { name: 'Stop the call' })).toBeNull();
  });

  it('stays quiet when the browser refuses to play audio', async () => {
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockRejectedValue(new Error('blocked'));
    const user = userEvent.setup();
    renderCall();
    await user.click(screen.getByRole('button', { name: 'Hear it make a call' }));
    expect(screen.queryByRole('button', { name: 'Stop the call' })).toBeNull();
  });
});

describe('<ClaimsBoard />', () => {
  it('shows every result before any animation runs', () => {
    render(<ClaimsBoard />);
    expect(screen.getAllByRole('listitem')).toHaveLength(8);
    expect(screen.queryByText('On the phone')).toBeNull();
  });
});
