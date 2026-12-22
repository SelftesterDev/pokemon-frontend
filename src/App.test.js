import React from 'react';
import { act } from 'react-dom/test-utils';
import { createRoot } from 'react-dom/client';

test('loads data from the backend on the host that served the page', async () => {
  const originalLocation = window.location;
  delete window.location;
  window.location = { protocol: 'http:', hostname: 'self' };
  global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve({ data: [] }) }));

  const App = require('./App').default;
  const container = document.createElement('div');
  await act(async () => {
    createRoot(container).render(<App />);
  });

  window.location = originalLocation;
  expect(global.fetch).toHaveBeenCalledWith('http://self:3001/api/pokemons');
});
