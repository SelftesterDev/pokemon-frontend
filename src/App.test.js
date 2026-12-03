const originalLocation = window.location;
const originalApiUrl = process.env.REACT_APP_API_URL;

const stubHostname = (hostname) => {
  delete window.location;
  window.location = { hostname };
};

// App reads REACT_APP_API_URL and window.location at module load, so each case loads a fresh copy.
const renderApp = async () => {
  jest.resetModules();
  const { createRoot } = require('react-dom/client');
  const { act } = require('react-dom/test-utils');
  const App = require('./App').default;
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(<App />);
  });
  return { container, root };
};

describe('App API base URL', () => {
  let mounted;

  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    global.fetch = jest.fn(() =>
      Promise.resolve({ ok: true, json: async () => ({ success: true, data: [] }) })
    );
    mounted = null;
  });

  afterEach(() => {
    if (mounted) {
      mounted.root.unmount();
      mounted.container.remove();
    }
    if (window.location !== originalLocation) {
      window.location = originalLocation;
    }
    if (originalApiUrl === undefined) {
      delete process.env.REACT_APP_API_URL;
    } else {
      process.env.REACT_APP_API_URL = originalApiUrl;
    }
  });

  test('default API base uses window.location.hostname on port 3001 when REACT_APP_API_URL is unset', async () => {
    delete process.env.REACT_APP_API_URL;
    stubHostname('self');

    mounted = await renderApp();

    expect(global.fetch.mock.calls[0][0]).toBe('http://self:3001/api/pokemons');
    expect(global.fetch.mock.calls[1][0]).toBe('http://self:3001/api/types');
  });

  test('REACT_APP_API_URL still overrides the default', async () => {
    process.env.REACT_APP_API_URL = 'http://api.example:9999';
    stubHostname('self');

    mounted = await renderApp();

    expect(global.fetch.mock.calls[0][0]).toBe('http://api.example:9999/api/pokemons');
    expect(global.fetch.mock.calls[1][0]).toBe('http://api.example:9999/api/types');
  });
});
