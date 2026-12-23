import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from './App';

afterEach(() => { delete global.fetch; });

test('loads the API from the same origin and shows the name search label', async () => {
  global.fetch = jest.fn((url) => Promise.resolve({ ok: true, json: () => Promise.resolve(url.endsWith('/api/types') ? { data: ['Fire'] } : { data: [] }) }));
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(<App />);
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  expect(global.fetch.mock.calls.map((call) => call[0])).toEqual(['/api/pokemons', '/api/types']);
  expect(container.textContent).toContain('Search by Pokemon Name:');
  act(() => root.unmount());
  container.remove();
});
