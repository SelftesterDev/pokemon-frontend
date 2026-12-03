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

  test('name label reads "Search by Pokemon Name:"', () => {
    const label = container.querySelector("label[for='name-filter']");
    expect(label.textContent.trim()).toBe('Search by Pokemon Name:');
  });

  test('page no longer shows the old "Search by Name:" label', () => {
    expect(container.textContent).not.toContain('Search by Name:');
  });

  test('name label is bound to the name input', () => {
    const input = container.querySelector("label[for='name-filter'] ~ input#name-filter");
    expect(input).not.toBeNull();
  });
});
