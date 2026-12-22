import React from 'react';
import { act } from 'react-dom/test-utils';
import { createRoot } from 'react-dom/client';

test('fetches from the backend on the page host and renders the search label', async () => {
  delete window.location;
  window.location = { hostname: 'self', protocol: 'http:' };
  // Required after the location stub: App.js reads window.location.hostname at module load.
  const App = require('./App').default;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  global.fetch = jest.fn((url) => Promise.resolve({
    ok: true,
    json: () => Promise.resolve(url.endsWith('/api/types') ? { data: ['fire'] } : { data: [] }),
  }));
  const container = document.createElement('div');
  document.body.appendChild(container);
  await act(async () => { createRoot(container).render(<App />); });
  expect(global.fetch).toHaveBeenCalledWith('http://self:3001/api/pokemons');
  expect(global.fetch).toHaveBeenCalledWith('http://self:3001/api/types');
  expect(container.textContent).toContain('Search by Pokemon Name:');
});
