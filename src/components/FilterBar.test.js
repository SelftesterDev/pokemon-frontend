import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

describe('FilterBar', () => {
  let container;
  let root;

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
    const label = container.querySelector('label[for="name-filter"]');
    expect(label.textContent.trim()).toBe('Search by Pokemon Name:');
  });

  test('name search label is bound to the name input', () => {
    const label = container.querySelector('label[for="name-filter"]');
    const input = container.querySelector('#name-filter');
    expect(label).not.toBeNull();
    expect(input).not.toBeNull();
    expect(input.tagName).toBe('INPUT');
  });

  test('type filter label text is unchanged', () => {
    const label = container.querySelector('label[for="type-filter"]');
    expect(label.textContent.trim()).toBe('Filter by Type:');
  });
});
