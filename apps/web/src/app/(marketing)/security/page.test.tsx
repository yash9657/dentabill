import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import SecurityPage from './page.js';

describe('/security', () => {
  it('renders the hero h1', () => {
    render(<SecurityPage />);
    expect(
      screen.getByRole('heading', { level: 1, name: /patient data, handled with care/i }),
    ).toBeInTheDocument();
  });

  it('renders all five major section headings', () => {
    render(<SecurityPage />);
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /how we handle patient data today/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /sign a baa before any real patient data/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /vendors we share data with/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /found something\? tell us first/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /soc 2 and the public status page/i }),
    ).toBeInTheDocument();
  });

  it('says what happens to dates of birth without claiming they stay in the browser', () => {
    const { container } = render(<SecurityPage />);
    expect(container).toHaveTextContent(/whole file, including patient dates of birth, is sent/i);
    expect(container).toHaveTextContent(/do not save the full date of birth in the claim record/i);
    expect(container).not.toHaveTextContent(/before they leave|cannot leak|build-time error/i);
  });

  it('renders the sub-processor table with three columns and every vendor in use', () => {
    render(<SecurityPage />);
    const table = screen.getByRole('table');
    expect(table).toBeInTheDocument();
    const headerCells = screen.getAllByRole('columnheader');
    expect(headerCells).toHaveLength(3);
    const dataRows = screen.getAllByRole('row').filter((r) => r.querySelectorAll('td').length > 0);
    expect(dataRows.length).toBeGreaterThanOrEqual(5);
  });

  it('routes legal, security, and disclosure inquiries to the contact form', () => {
    render(<SecurityPage />);
    expect(screen.getByRole('link', { name: /our legal contact form/i })).toHaveAttribute(
      'href',
      '/contact',
    );
    const securityLinks = screen.getAllByRole('link', { name: /our contact form/i });
    expect(securityLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of securityLinks) {
      expect(link).toHaveAttribute('href', '/contact');
    }
  });

  it('renders the closing CTAs', () => {
    render(<SecurityPage />);
    expect(screen.getByRole('link', { name: /talk to security/i })).toHaveAttribute(
      'href',
      '/contact',
    );
    expect(screen.getByRole('link', { name: /get started free/i })).toHaveAttribute(
      'href',
      '/sign-up',
    );
  });
});
