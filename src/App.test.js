import React from 'react';

global.IS_REACT_ACT_ENVIRONMENT = true;

// API_BASE_URL is read once when App loads, so each case loads App in its own module registry.
const renderApp = async ({ hostname, apiUrl }) => {
  delete window.location;
  window.location = { hostname };
  if (apiUrl === undefined) {
    delete process.env.REACT_APP_API_URL;
  } else {
    process.env.REACT_APP_API_URL = apiUrl;
  }

  const fetchMock = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve({ data: [] }) })
  );
  global.fetch = fetchMock;

  let loaded;
  jest.isolateModules(() => {
    loaded = {
      App: require('./App').default,
      createRoot: require('react-dom/client').createRoot,
      act: require('react-dom/test-utils').act,
    };
  });

  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = loaded.createRoot(container);
  await loaded.act(async () => {
    root.render(React.createElement(loaded.App));
    await new Promise(resolve => setTimeout(resolve, 0));
  });

  return { container, fetchMock };
};

describe('App API base URL', () => {
  test('defaults to the page hostname on port 3001 when REACT_APP_API_URL is unset', async () => {
    const { fetchMock } = await renderApp({ hostname: 'self' });

    expect(fetchMock).toHaveBeenCalledWith('http://self:3001/api/pokemons');
    expect(fetchMock).toHaveBeenCalledWith('http://self:3001/api/types');
  });

  test('uses localhost:3001 when the page is opened on localhost', async () => {
    const { fetchMock } = await renderApp({ hostname: 'localhost' });

    expect(fetchMock).toHaveBeenCalledWith('http://localhost:3001/api/pokemons');
    expect(fetchMock).toHaveBeenCalledWith('http://localhost:3001/api/types');
  });

  test('REACT_APP_API_URL overrides the default', async () => {
    const { fetchMock } = await renderApp({
      hostname: 'self',
      apiUrl: 'http://example.test:3001',
    });

    expect(fetchMock).toHaveBeenCalledWith('http://example.test:3001/api/pokemons');
    expect(fetchMock).toHaveBeenCalledWith('http://example.test:3001/api/types');
  });

  test('shows the name search label once data loads', async () => {
    const { container } = await renderApp({ hostname: 'localhost' });

    expect(container.textContent).toContain('Search by Pokemon Name:');
  });
});
