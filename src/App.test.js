describe('App API base URL', () => {
  beforeEach(() => {
    jest.resetModules();
    global.fetch = jest.fn(() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve({ data: [] }) })
    );
  });

  afterEach(() => {
    delete process.env.REACT_APP_API_URL;
  });

  const renderAppAndGetFirstFetchUrl = async () => {
    const { createElement } = require('react');
    const { act } = require('react-dom/test-utils');
    const { createRoot } = require('react-dom/client');
    const App = require('./App').default;

    const container = document.createElement('div');
    document.body.appendChild(container);
    await act(async () => {
      createRoot(container).render(createElement(App));
    });
    container.remove();
    return global.fetch.mock.calls[0][0];
  };

  test('fetches from the same origin when REACT_APP_API_URL is empty', async () => {
    process.env.REACT_APP_API_URL = '';

    expect(await renderAppAndGetFirstFetchUrl()).toBe('/api/pokemons');
  });

  test('falls back to localhost:3001 when REACT_APP_API_URL is unset', async () => {
    expect(await renderAppAndGetFirstFetchUrl()).toBe('http://localhost:3001/api/pokemons');
  });
});
