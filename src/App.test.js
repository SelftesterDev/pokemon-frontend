const originalLocation = window.location;

// App reads the API base once at module load, so each case loads a fresh copy of App
const renderAppAt = async (url) => {
  delete window.location;
  window.location = new URL(url);
  jest.resetModules();

  const React = require('react');
  const { createRoot } = require('react-dom/client');
  const { act: freshAct } = require('react-dom/test-utils');
  const App = require('./App').default;

  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve({ data: [] }) })
  );

  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await freshAct(async () => {
    root.render(React.createElement(App));
  });

  return global.fetch.mock.calls.map(([requestUrl]) => requestUrl);
};

describe('API base URL', () => {
  afterEach(() => {
    window.location = originalLocation;
    delete process.env.REACT_APP_API_URL;
  });

  test('page served from another host calls the backend on that host, port 3001', async () => {
    const calls = await renderAppAt('http://self:3002/');

    expect(calls).toEqual([
      'http://self:3001/api/pokemons',
      'http://self:3001/api/types',
    ]);
  });

  test('page served from localhost:3000 calls the backend on localhost:3001', async () => {
    const calls = await renderAppAt('http://localhost:3000/');

    expect(calls[0]).toBe('http://localhost:3001/api/pokemons');
  });

  test('REACT_APP_API_URL overrides the page-derived backend URL', async () => {
    process.env.REACT_APP_API_URL = 'https://api.example.com';

    const calls = await renderAppAt('http://self:3002/');

    expect(calls[0]).toBe('https://api.example.com/api/pokemons');
  });
});
