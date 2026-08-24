import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('RSU Operations dashboard', () => {
  it('renders key operational data', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Network overview' })).toBeInTheDocument();
    expect(screen.getByText('Active RSUs')).toBeInTheDocument();
    expect(screen.getByText('RSU-0004')).toBeInTheDocument();
  });
  it('filters RSUs by search query', async () => {
    const user = userEvent.setup(); render(<App />);
    await user.type(screen.getByRole('textbox', { name: 'Search RSUs' }), '0004');
    expect(screen.getByText('RSU-0004')).toBeInTheDocument();
    expect(screen.queryByText('RSU-0001')).not.toBeInTheDocument();
  });
  it('filters RSUs by selected status', async () => {
    const user = userEvent.setup(); render(<App />);
    await user.click(screen.getByRole('button', { name: /filter/i }));
    await user.click(screen.getByRole('button', { name: 'Offline' }));
    expect(screen.getByText('RSU-0005')).toBeInTheDocument();
    expect(screen.queryByText('RSU-0001')).not.toBeInTheDocument();
  });
  it('shows alert details when a live alert is selected', async () => {
    const user = userEvent.setup(); render(<App />);
    await user.click(screen.getByRole('button', { name: /RSU-0078/i }));
    expect(screen.getByRole('status')).toHaveTextContent('RSU-0078');
  });
  it('changes export feedback after export is requested', async () => {
    const user = userEvent.setup(); render(<App />);
    await user.click(screen.getByRole('button', { name: '⇩ Export' }));
    expect(screen.getByRole('button', { name: /exported/i })).toBeInTheDocument();
  });
  it('supports navigation, map selections, and dismissing the resulting detail', async () => {
    const user = userEvent.setup(); render(<App />);
    await user.click(screen.getByRole('button', { name: 'Settings' }));
    expect(screen.getByRole('heading', { name: 'Settings' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'RSU map marker 1' }));
    expect(screen.getByRole('status')).toHaveTextContent('RSU-0001');
    await user.click(screen.getByRole('button', { name: 'Dismiss alert' }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'View all' }));
    expect(screen.getByRole('heading', { name: 'Alerts' })).toBeInTheDocument();
  });
});
