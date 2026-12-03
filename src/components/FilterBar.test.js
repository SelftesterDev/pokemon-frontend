import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

let container;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
});

afterEach(() => {
  document.body.removeChild(container);
});

const renderFilterBar = () => {
  const root = createRoot(container);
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
};

test('name search label reads "Search by Pokemon Name:"', () => {
  renderFilterBar();
  const label = container.querySelector('label[for="name-filter"]');
  expect(label.textContent).toBe('Search by Pokemon Name:');
});

test('name search label is bound to the name input', () => {
  renderFilterBar();
  const label = container.querySelector('label[for="name-filter"]');
  const input = container.querySelector('#name-filter');
  expect(input.tagName).toBe('INPUT');
  expect(label.htmlFor).toBe(input.id);
});
