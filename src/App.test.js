global.IS_REACT_ACT_ENVIRONMENT = true;

const originalLocation = window.location;
const originalApiUrl = process.env.REACT_APP_API_URL;

// API_BASE_URL is read when App.js loads, so App is loaded per hostname in its own module registry.
function loadAppOn(hostname) {
  delete window.location;
  window.location = { hostname };
  let loaded;
  jest.isolateModules(() => {
    loaded = {
      createRoot: require('react-dom/client').createRoot,
      act: require('react-dom/test-utils').act,
      App: require('./App').default,
      React: require('react'),
    };
  });
  return loaded;
}

describe('App API base URL and search label', () => {
  let container;
  let root;

  beforeEach(() => {
    delete process.env.REACT_APP_API_URL;
    global.fetch = jest.fn(() =>
      Promise.resolve({ ok: true, json: async () => ({ success: true, data: [] }) })
    );
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    if (root) {
      root.unmount();
      root = null;
    }
    container.remove();
    window.location = originalLocation;
    if (originalApiUrl === undefined) {
      delete process.env.REACT_APP_API_URL;
    } else {
      process.env.REACT_APP_API_URL = originalApiUrl;
    }
  });

  async function renderAppOn(hostname) {
    const { createRoot, act, App, React } = loadAppOn(hostname);
    root = createRoot(container);
    await act(async () => {
      root.render(React.createElement(App));
      await new Promise(resolve => setTimeout(resolve, 0));
    });
  }

  test('defaults the API base to port 3001 on localhost', async () => {
    await renderAppOn('localhost');
    expect(global.fetch.mock.calls[0][0]).toBe('http://localhost:3001/api/pokemons');
  });

  test('defaults the API base to port 3001 on the page hostname', async () => {
    await renderAppOn('self');
    expect(global.fetch.mock.calls[0][0]).toBe('http://self:3001/api/pokemons');
  });

  test('shows the "Search by Pokemon Name:" label once data loads', async () => {
    await renderAppOn('localhost');
    expect(container.textContent).toContain('Search by Pokemon Name:');
  });
});
