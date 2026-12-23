import React from 'react';
import { act } from 'react-dom/test-utils';
import { createRoot } from 'react-dom/client';

const POKEMON = [{ id: 1, name: 'Bulbasaur', type: ['Grass'], legendary: false, image: '' }];

let root;
let container;
let originalLocation;
let originalApiUrl;

const loadApp = async () => {
  let App;
  jest.isolateModules(() => {
    App = require('./App').default;
  });
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(<App />);
    await new Promise(resolve => setTimeout(resolve, 0));
  });
};

beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  global.fetch = jest.fn(url =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve(url.endsWith('/api/types') ? { data: ['fire'] } : { data: POKEMON })
    })
  );
  originalLocation = window.location;
  delete window.location;
  window.location = { hostname: 'self', reload: jest.fn() };
  originalApiUrl = process.env.REACT_APP_API_URL;
  delete process.env.REACT_APP_API_URL;
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  delete global.fetch;
  window.location = originalLocation;
  if (originalApiUrl === undefined) {
    delete process.env.REACT_APP_API_URL;
  } else {
    process.env.REACT_APP_API_URL = originalApiUrl;
  }
});

test('fetches the API from the page host when REACT_APP_API_URL is unset', async () => {
  await loadApp();

  expect(global.fetch).toHaveBeenCalledWith('http://self:3001/api/pokemons');
  expect(global.fetch).toHaveBeenCalledWith('http://self:3001/api/types');
});

test('renders the "Search by Pokemon Name:" label once data loads', async () => {
  await loadApp();

  expect(container.textContent).toContain('Search by Pokemon Name:');
});

test('REACT_APP_API_URL overrides the default API host', async () => {
  process.env.REACT_APP_API_URL = 'http://example.test:9999';
  await loadApp();

  expect(global.fetch).toHaveBeenCalledWith('http://example.test:9999/api/pokemons');
  expect(global.fetch).toHaveBeenCalledWith('http://example.test:9999/api/types');
});
