import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';

test('fetches from the backend on the page host when REACT_APP_API_URL is unset', async () => {
  const originalLocation = window.location;
  const originalFetch = global.fetch;
  delete window.location;
  window.location = new URL('http://self:3002/');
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

  expect(global.fetch.mock.calls[0][0]).toBe('http://self:3001/api/pokemons');

  act(() => root.unmount());
  container.remove();
  window.location = originalLocation;
  global.fetch = originalFetch;
});
