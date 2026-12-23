import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import PrivacyPage from './page.js';

describe('/privacy', () => {
  it('renders the hero h1 and an effective date', () => {
    render(<PrivacyPage />);
    expect(
      screen.getByRole('heading', { level: 1, name: /short, honest privacy policy/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/effective.*2026/i)).toBeInTheDocument();
  });

  it('renders all required policy section headings', () => {
    render(<PrivacyPage />);
    const headings = [
      /information we collect/i,
      /how we use information/i,
      /^phi specifically/i,
      /sharing and disclosure/i,
      /^cookies$/i,
      /retention and deletion/i,
      /your rights/i,
      /^children$/i,
      /changes to this policy/i,
      /^contact$/i,
    ];
    for (const re of headings) {
      expect(screen.getByRole('heading', { level: 2, name: re })).toBeInTheDocument();
    }
  });

  it('sends inquiries to the contact form, not to placeholder mailboxes', () => {
    const { container } = render(<PrivacyPage />);
    expect(screen.getAllByRole('link', { name: 'our contact form' })[0]).toHaveAttribute(
      'href',
      '/contact',
    );
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
  });

  it('describes date-of-birth handling and deletion as they work today', () => {
    const { container } = render(<PrivacyPage />);
    expect(container).toHaveTextContent(/including patient dates of birth, is sent to our API/i);
    expect(container).toHaveTextContent(/do not save the full date of birth in the claim record/i);
    expect(container).toHaveTextContent(/to ask us to delete an organisation/i);
    expect(container).not.toHaveTextContent(/before they leave|cannot leak|hard delete/i);
  });

  it('cross-links the security page from the PHI and sharing sections', () => {
    render(<PrivacyPage />);
    const securityLinks = screen
      .getAllByRole('link')
      .filter((a) => a.getAttribute('href') === '/security');
    expect(securityLinks.length).toBeGreaterThanOrEqual(2);
  });
});
