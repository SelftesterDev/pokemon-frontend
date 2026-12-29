import { act } from 'react-dom/test-utils';
import { createRoot } from 'react-dom/client';

const flush = () => act(() => new Promise(resolve => setTimeout(resolve, 0)));

describe('App backend URL', () => {
  const originalLocation = window.location;
  const originalFetch = global.fetch;
  const originalApiUrl = process.env.REACT_APP_API_URL;
  let root;
  let container;

  beforeAll(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
  });

  beforeEach(() => {
    delete process.env.REACT_APP_API_URL;
    delete window.location;
    window.location = { protocol: 'http:', hostname: 'self' };

    // Only the page's own host answers, as an unreachable host would fail in a browser.
    global.fetch = jest.fn((url) => {
      if (!url.startsWith('http://self:3001/')) {
        return Promise.reject(new TypeError('Failed to fetch'));
      }
      const body = url.endsWith('/api/types') ? { data: ['fire'] } : { data: [] };
      return Promise.resolve({ ok: true, json: () => Promise.resolve(body) });
    });

    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    window.location = originalLocation;
    global.fetch = originalFetch;
    if (originalApiUrl === undefined) {
      delete process.env.REACT_APP_API_URL;
    } else {
      process.env.REACT_APP_API_URL = originalApiUrl;
    }
  });

  const renderApp = async () => {
    let App;
    // Re-evaluate App.js so its module-level API_BASE_URL reads the current location.
    jest.isolateModules(() => {
      App = require('./App').default;
    });
    await act(async () => root.render(<App />));
    await flush();
  };

  test('falls back to the page host, not localhost, when REACT_APP_API_URL is unset', async () => {
    await renderApp();

    expect(global.fetch).toHaveBeenCalledWith('http://self:3001/api/pokemons');
    expect(global.fetch).toHaveBeenCalledWith('http://self:3001/api/types');
  });

  test('renders the labelled search instead of a connection error', async () => {
    await renderApp();

    expect(container.textContent).toContain('Search by Pokemon Name:');
    expect(container.textContent).not.toContain('Connection Error');
  });
});
