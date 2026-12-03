import { getApiBaseUrl } from './App';

const servedPage = { protocol: 'http:', hostname: 'self' };
const localhostPage = { protocol: 'http:', hostname: 'localhost' };

test('REACT_APP_API_URL wins when set', () => {
  expect(getApiBaseUrl('http://api.example:9000', servedPage)).toBe('http://api.example:9000');
});

test('unset REACT_APP_API_URL uses the page host on port 3001', () => {
  expect(getApiBaseUrl(undefined, servedPage)).toBe('http://self:3001');
});

test('unset REACT_APP_API_URL on localhost keeps http://localhost:3001', () => {
  expect(getApiBaseUrl(undefined, localhostPage)).toBe('http://localhost:3001');
});
