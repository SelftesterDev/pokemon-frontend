import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from './App';

const jsonResponse = data => ({ ok: true, json: () => Promise.resolve({ data }) });

describe('App', () => {
  let container;
  let root;
  let originalFetch;

  beforeEach(() => {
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

  const renderApp = async () => {
    await act(async () => {
      root.render(<App />);
      await new Promise(resolve => setTimeout(resolve, 0));
    });
  };

  it('requests the same-origin /api routes when REACT_APP_API_URL is unset', async () => {
    global.fetch = jest.fn(() => Promise.resolve(jsonResponse([])));

    await renderApp();

    expect(global.fetch.mock.calls.map(([url]) => url)).toEqual(['/api/pokemons', '/api/types']);
  });

  it('shows "Search by Pokemon Name:" once the data has loaded', async () => {
    global.fetch = jest.fn(() => Promise.resolve(jsonResponse([])));

    await renderApp();

    expect(container.querySelector('label[for="name-filter"]').textContent).toBe('Search by Pokemon Name:');
  });

  it('shows the Connection Error message when fetch rejects', async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error('network down')));
    jest.spyOn(console, 'error').mockImplementation(() => {});

    await renderApp();

    expect(container.textContent).toContain('Connection Error');
  });
});
