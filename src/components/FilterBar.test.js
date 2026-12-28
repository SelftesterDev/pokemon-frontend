import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

describe('FilterBar name search label', () => {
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

  test('label reads "Search by Pokemon Name:"', () => {
    const label = container.querySelector('label[for="name-filter"]');
    expect(label.textContent.trim()).toBe('Search by Pokemon Name:');
  });

  test('label is bound to the name input', () => {
    const input = container.querySelector('input#name-filter');
    expect(input).not.toBeNull();
    expect(input.labels[0].textContent.trim()).toBe('Search by Pokemon Name:');
  });

  test('old label text is no longer rendered', () => {
    expect(container.textContent).not.toContain('Search by Name:');
  });
});
