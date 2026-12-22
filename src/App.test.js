import React from 'react';

describe('API base URL', () => {
  const originalLocation = window.location;
  const originalApiUrl = process.env.REACT_APP_API_URL;
  let container;
  let root;
  let act;
  let fetchMock;

  // Load App and React DOM in one isolated registry so App's hooks share React with its renderer.
  const loadAppAt = async (hostname) => {
    delete window.location;
    window.location = { hostname, protocol: 'http:' };

    let App;
    let createRoot;
    jest.isolateModules(() => {
      App = require('./App').default;
      ({ createRoot } = require('react-dom/client'));
      ({ act } = require('react-dom/test-utils'));
    });

    root = createRoot(container);
    await act(async () => {
      root.render(<App />);
    });

    return fetchMock.mock.calls.map(([url]) => url);
  };

  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    delete process.env.REACT_APP_API_URL;
    fetchMock = jest.fn(() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve({ data: [] }) })
    );
    global.fetch = fetchMock;
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    window.location = originalLocation;
    if (originalApiUrl === undefined) {
      delete process.env.REACT_APP_API_URL;
    } else {
      process.env.REACT_APP_API_URL = originalApiUrl;
    }
  });

  test('defaults to the port 3001 backend on the page host', async () => {
    const urls = await loadAppAt('self');
    expect(urls).toEqual(
      expect.arrayContaining([
        'http://self:3001/api/pokemons',
        'http://self:3001/api/types',
      ])
    );
  });

  test('defaults to localhost when the page is served from localhost', async () => {
    const urls = await loadAppAt('localhost');
    expect(urls).toContain('http://localhost:3001/api/pokemons');
  });

  test('REACT_APP_API_URL overrides the page-host default', async () => {
    process.env.REACT_APP_API_URL = 'http://api.example:9000';
    const urls = await loadAppAt('self');
    expect(urls).toContain('http://api.example:9000/api/pokemons');
  });
});
