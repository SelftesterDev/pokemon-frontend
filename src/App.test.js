import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from './App';

const flush = () => new Promise(resolve => setTimeout(resolve, 0));

const renderApp = async () => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(<App />);
    await flush();
  });
  return { container, root };
};

describe('App data loading', () => {
  let container;
  let root;

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    delete global.fetch;
  });

  test('loads from same-origin /api routes and shows the name search label', async () => {
    global.fetch = jest.fn(async () => ({
      ok: true,
      json: async () => ({ data: [] }),
    }));

    ({ container, root } = await renderApp());

    expect(global.fetch).toHaveBeenCalledWith('/api/pokemons');
    expect(global.fetch).toHaveBeenCalledWith('/api/types');
    expect(container.textContent).toContain('Search by Pokemon Name:');
  });

  test('shows Connection Error when the API request fails', async () => {
    global.fetch = jest.fn(async () => {
      throw new TypeError('Failed to fetch');
    });

    ({ container, root } = await renderApp());

    expect(container.textContent).toContain('Connection Error');
  });
});
