import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import App from './App';

describe('App data loading', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ success: true, data: [] }),
      })
    );
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
    delete global.fetch;
  });

  const renderApp = async () => {
    await act(async () => {
      ReactDOM.render(<App />, container);
    });
  };

  it('fetches pokemon and types from same-origin /api routes', async () => {
    await renderApp();

    expect(global.fetch.mock.calls.map(call => call[0])).toEqual([
      '/api/pokemons',
      '/api/types',
    ]);
  });

  it('shows the filter bar with the search label once data loads', async () => {
    await renderApp();

    expect(container.textContent).toContain('Search by Pokemon Name:');
  });
});
