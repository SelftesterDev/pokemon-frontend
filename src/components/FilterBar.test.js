import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

describe('FilterBar search label', () => {
  let container;
  let root;

  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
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
    const label = container.querySelector('label[for="name-filter"]');
    expect(label.textContent).toBe('Search by Pokemon Name:');
  });

  test('name label is still bound to the name input', () => {
    const label = container.querySelector('label[for="name-filter"]');
    expect(container.querySelector(`#${label.htmlFor}`)).not.toBeNull();
  });

  test('stale label text "Search by Name:" is gone', () => {
    expect(document.body.textContent).not.toContain('Search by Name:');
  });
});
