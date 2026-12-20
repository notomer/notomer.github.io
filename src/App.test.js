import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';

beforeAll(() => { Element.prototype.scrollIntoView = () => {}; });

test('professional background is readable without carousel interaction', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Software Engineer', exact: true })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'Software Engineering Intern' })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'Quantitative Technical Expert' })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'Education' })).toBeVisible();
  expect(screen.queryByRole('link', { name: /Explore my work/ })).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /Résumé/ })).not.toBeInTheDocument();
  const footer = screen.getByRole('contentinfo');
  expect(footer.children).toHaveLength(1);
  expect(footer.firstElementChild.tagName).toBe('WEB-MUSIC-IPOD');
});

test('selecting a book shows inline details without a dialog', async () => {
  render(<App />);
  const trigger = screen.getByRole('button', { name: 'More about The Mom Test by Rob Fitzpatrick' });
  fireEvent.click(trigger);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'The Mom Test' })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Done' }));
  await waitFor(() => expect(screen.queryByRole('heading', { name: 'The Mom Test' })).not.toBeInTheDocument());
});

test('clicking outside the shelf closes the open book', async () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'More about The Mom Test by Rob Fitzpatrick' }));
  fireEvent.pointerDown(screen.getByRole('heading', { name: 'Education' }));
  await waitFor(() => expect(screen.queryByRole('heading', { name: 'The Mom Test' })).not.toBeInTheDocument());
});
