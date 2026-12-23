const flushPromises = () => new Promise(resolve => setTimeout(resolve, 0));

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

// API_BASE_URL is read once at module load, so each case re-evaluates App with its own env.
async function renderAppWithEnv(apiUrl) {
  if (apiUrl === undefined) {
    delete process.env.REACT_APP_API_URL;
  } else {
    process.env.REACT_APP_API_URL = apiUrl;
  }

  let React, ReactDOMClient, act, App;
  jest.isolateModules(() => {
    React = require('react');
    ReactDOMClient = require('react-dom/client');
    ({ act } = require('react-dom/test-utils'));
    App = require('./App').default;
  });

  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = ReactDOMClient.createRoot(container);
  await act(async () => {
    root.render(React.createElement(App));
    await flushPromises();
  });

  return { container, root };
}

describe('App API base URL', () => {
  const originalApiUrl = process.env.REACT_APP_API_URL;
  let mounted;

  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve({ data: [] }) })
    );
  });

  afterEach(() => {
    if (mounted) {
      mounted.root.unmount();
      mounted.container.remove();
      mounted = null;
    }
    if (originalApiUrl === undefined) {
      delete process.env.REACT_APP_API_URL;
    } else {
      process.env.REACT_APP_API_URL = originalApiUrl;
    }
  });

  test('without REACT_APP_API_URL, fetches same-origin /api paths and shows the name filter label', async () => {
    mounted = await renderAppWithEnv(undefined);

    expect(global.fetch).toHaveBeenCalledWith('/api/pokemons');
    expect(global.fetch).toHaveBeenCalledWith('/api/types');
    expect(mounted.container.textContent).toContain('Search by Pokemon Name:');
  });

  test('with REACT_APP_API_URL set, fetches from that base URL', async () => {
    mounted = await renderAppWithEnv('http://example.test');

    expect(global.fetch).toHaveBeenCalledWith('http://example.test/api/pokemons');
    expect(global.fetch).toHaveBeenCalledWith('http://example.test/api/types');
  });
});
