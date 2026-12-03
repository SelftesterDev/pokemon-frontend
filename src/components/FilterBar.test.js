import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

global.IS_REACT_ACT_ENVIRONMENT = true;

describe('FilterBar name search label', () => {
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

  test('label reads "Search by Pokemon Name:"', () => {
    const label = container.querySelector('label[for="name-filter"]');
    expect(label.textContent).toBe('Search by Pokemon Name:');
  });

  test('old label "Search by Name:" is no longer rendered', () => {
    expect(container.textContent).not.toContain('Search by Name:');
  });

  test('label stays bound to the name input via htmlFor/id', () => {
    const label = container.querySelector('label[for="name-filter"]');
    const input = container.querySelector('#name-filter');
    expect(label).not.toBeNull();
    expect(input).not.toBeNull();
    expect(input.tagName).toBe('INPUT');
  });
});
