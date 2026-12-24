import React from 'react';
import ReactDOM from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from './App';

const jsonResponse = (body) => Promise.resolve({ ok: true, json: () => Promise.resolve(body) });

describe('App initial data load', () => {
  let container;
  let root;

  beforeEach(() => {
    global.fetch = jest.fn((url) => {
      if (url === '/api/pokemons') return jsonResponse({ success: true, data: [] });
      if (url === '/api/types') return jsonResponse({ success: true, data: ['fire'] });
      return Promise.reject(new Error(`unexpected fetch ${url}`));
    });
    container = document.createElement('div');
    document.body.appendChild(container);
    root = ReactDOM.createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    delete global.fetch;
  });

  test('fetches same-origin /api paths and shows the search label', async () => {
    await act(async () => {
      root.render(<App />);
    });

    expect(global.fetch).toHaveBeenCalledWith('/api/pokemons');
    expect(global.fetch).toHaveBeenCalledWith('/api/types');
    expect(container.textContent).toContain('Search by Pokemon Name:');
    expect(container.textContent).not.toContain('Connection Error');
  });
});
