import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from './App';

test('fetches Pokemon data from the backend on the page host and shows the name filter', async () => {
  const originalLocation = window.location;
  delete window.location;
  window.location = { protocol: 'http:', hostname: 'self', reload: jest.fn() };
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve({ data: [] }) })
  );

  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(<App />);
  });

  expect(global.fetch).toHaveBeenCalledWith('http://self:3001/api/pokemons');
  expect(global.fetch).toHaveBeenCalledWith('http://self:3001/api/types');
  expect(container.querySelector('label[for="name-filter"]').textContent.trim()).toBe(
    'Search by Pokemon Name:'
  );

  act(() => root.unmount());
  container.remove();
  window.location = originalLocation;
});
