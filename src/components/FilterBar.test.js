import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

let container;
let root;

const labelText = (htmlFor) =>
  container.querySelector(`label[for="${htmlFor}"]`).textContent.trim();

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root.render(
      <FilterBar
        filters={{ name: '', type: '', legendary: '' }}
        types={[]}
        onFilterChange={() => {}}
        onClearFilters={() => {}}
      />
    );
  });
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

test('name search label reads "Search by Pokemon Name:"', () => {
  expect(labelText('name-filter')).toBe('Search by Pokemon Name:');
});

test('name search label is bound to the name input', () => {
  expect(container.querySelector('#name-filter').tagName).toBe('INPUT');
});

test('type and legendary labels keep their text', () => {
  expect(labelText('type-filter')).toBe('Filter by Type:');
  expect(labelText('legendary-filter')).toBe('Legendary Status:');
});
