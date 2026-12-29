import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';

test('API calls default to the page host on port 3001', async () => {
  const originalLocation = window.location;
  delete window.location;
  window.location = { protocol: 'http:', hostname: 'self', reload: jest.fn() };
  const fetchMock = jest.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve({ data: [] }) }));
  global.fetch = fetchMock;
  const App = require('./App').default;
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(<App />);
  });
  expect(fetchMock).toHaveBeenCalledWith('http://self:3001/api/pokemons');
  expect(fetchMock).toHaveBeenCalledWith('http://self:3001/api/types');
  act(() => root.unmount());
  container.remove();
  window.location = originalLocation;
});
