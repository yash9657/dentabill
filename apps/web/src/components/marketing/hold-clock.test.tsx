import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { HoldClock } from './hold-clock.js';

describe('<HoldClock />', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('counts up from the moment the page opens', () => {
    render(<HoldClock />);
    expect(screen.getByText('0:00')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(65_000);
    });
    expect(screen.getByText('1:05')).toBeInTheDocument();
  });

  it('hides the ticking digits from assistive technology', () => {
    render(<HoldClock />);
    expect(screen.getByText('0:00')).toHaveAttribute('aria-hidden', 'true');
  });
});
