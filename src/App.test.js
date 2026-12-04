import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';

test('fetches the API from the host that served the page and renders the filter bar', async () => {
  const originalLocation = window.location;
  delete window.location;
  window.location = { hostname: 'pokemon.test' };
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve({ data: [] }) })
  );

  const App = require('./App').default;
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);

  await act(async () => {
    root.render(<App />);
  });

  expect(global.fetch).toHaveBeenCalledWith('http://pokemon.test:3001/api/pokemons');
  expect(container.querySelector("label[for='name-filter']").textContent.trim()).toBe(
    'Search by Pokemon Name:'
  );

  act(() => root.unmount());
  container.remove();
  window.location = originalLocation;
  delete global.fetch;
});
