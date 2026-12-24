import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from './App';

const okResponse = () => ({ ok: true, json: () => Promise.resolve({ data: [] }) });

describe('App API calls and search label', () => {
  let container;
  let root;
  let originalFetch;

  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    delete process.env.REACT_APP_API_URL;
    originalFetch = global.fetch;
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  test('calls the API through same-origin relative paths and shows the label', async () => {
    global.fetch = jest.fn(() => Promise.resolve(okResponse()));

    await act(async () => {
      root.render(<App />);
    });

    expect(global.fetch.mock.calls[0][0]).toBe('/api/pokemons');
    expect(global.fetch.mock.calls[1][0]).toBe('/api/types');
    expect(container.textContent).toContain('Search by Pokemon Name:');
  });

  test('a rejected fetch still shows the Connection Error branch without the label', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    global.fetch = jest.fn(() => Promise.reject(new Error('network down')));

    await act(async () => {
      root.render(<App />);
    });

    expect(container.textContent).toContain('Connection Error');
    expect(container.textContent).not.toContain('Search by Pokemon Name:');
  });
});
