const originalLocation = window.location;
const originalApiUrl = process.env.REACT_APP_API_URL;

// App reads REACT_APP_API_URL and window.location once at module load, so each case loads a fresh module.
const loadApp = ({ hostname, apiUrl }) => {
  delete window.location;
  window.location = { hostname };
  if (apiUrl === undefined) {
    delete process.env.REACT_APP_API_URL;
  } else {
    process.env.REACT_APP_API_URL = apiUrl;
  }

  let loaded;
  jest.isolateModules(() => {
    loaded = {
      App: require('./App').default,
      createRoot: require('react-dom/client').createRoot,
      act: require('react').act,
    };
  });
  return loaded;
};

const collectFetchUrls = async ({ App, createRoot, act: isolatedAct }) => {
  const root = createRoot(document.createElement('div'));
  await isolatedAct(async () => {
    root.render(<App />);
  });
  await isolatedAct(async () => {
    root.unmount();
  });
  return global.fetch.mock.calls.map(([url]) => url);
};

describe('App API base URL', () => {
  beforeAll(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
  });

  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({ ok: true, json: async () => ({ success: true, data: [] }) })
    );
  });

  afterEach(() => {
    delete window.location;
    window.location = originalLocation;
    if (originalApiUrl === undefined) {
      delete process.env.REACT_APP_API_URL;
    } else {
      process.env.REACT_APP_API_URL = originalApiUrl;
    }
  });

  it('calls the backend on the page host when REACT_APP_API_URL is unset', async () => {
    const urls = await collectFetchUrls(loadApp({ hostname: 'self', apiUrl: undefined }));

    expect(urls).toEqual(['http://self:3001/api/pokemons', 'http://self:3001/api/types']);
  });

  it('keeps localhost:3001 when the page is served from localhost', async () => {
    const urls = await collectFetchUrls(loadApp({ hostname: 'localhost', apiUrl: undefined }));

    expect(urls).toEqual(['http://localhost:3001/api/pokemons', 'http://localhost:3001/api/types']);
  });

  it('uses REACT_APP_API_URL when it is set', async () => {
    const urls = await collectFetchUrls(
      loadApp({ hostname: 'self', apiUrl: 'http://example.test:9000' })
    );

    expect(urls).toEqual(['http://example.test:9000/api/pokemons', 'http://example.test:9000/api/types']);
  });
});
