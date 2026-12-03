global.IS_REACT_ACT_ENVIRONMENT = true;

const originalLocation = window.location;
const originalApiUrl = process.env.REACT_APP_API_URL;

async function renderAppAndCollectFetchUrls({ apiUrl, hostname }) {
  if (apiUrl === undefined) {
    delete process.env.REACT_APP_API_URL;
  } else {
    process.env.REACT_APP_API_URL = apiUrl;
  }
  delete window.location;
  window.location = { hostname };
  global.fetch = jest.fn(async () => ({
    ok: true,
    json: async () => ({ success: true, data: [] })
  }));

  // Fresh module graph so App's module-level API_BASE_URL is re-evaluated and
  // React/react-dom are the same instance that App uses.
  jest.resetModules();
  const React = require('react');
  const { createRoot } = require('react-dom/client');
  const { act } = require('react-dom/test-utils');
  const App = require('./App').default;

  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(React.createElement(App));
  });
  act(() => root.unmount());
  container.remove();

  return global.fetch.mock.calls.map(call => call[0]);
}

afterEach(() => {
  window.location = originalLocation;
  if (originalApiUrl === undefined) {
    delete process.env.REACT_APP_API_URL;
  } else {
    process.env.REACT_APP_API_URL = originalApiUrl;
  }
});

describe('App API base URL', () => {
  test('defaults to the page hostname on port 3001 when REACT_APP_API_URL is unset', async () => {
    const urls = await renderAppAndCollectFetchUrls({ apiUrl: undefined, hostname: 'self' });

    expect(urls).toEqual([
      'http://self:3001/api/pokemons',
      'http://self:3001/api/types'
    ]);
  });

  test('REACT_APP_API_URL overrides the default base URL', async () => {
    const urls = await renderAppAndCollectFetchUrls({
      apiUrl: 'http://api.example:9999',
      hostname: 'self'
    });

    expect(urls).toEqual([
      'http://api.example:9999/api/pokemons',
      'http://api.example:9999/api/types'
    ]);
  });
});
