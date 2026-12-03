import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

global.IS_REACT_ACT_ENVIRONMENT = true;

describe('FilterBar search label', () => {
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

  test('labels the search input as "Search by Pokemon Name:"', () => {
    const label = container.querySelector('label[for="name-filter"]');
    expect(label.textContent.trim()).toBe('Search by Pokemon Name:');
  });

  test('binds the label to the text input', () => {
    const label = container.querySelector('label[for="name-filter"]');
    const input = container.querySelector('#name-filter');
    expect(label.htmlFor).toBe('name-filter');
    expect(input).not.toBeNull();
    expect(input.tagName).toBe('INPUT');
    expect(input.type).toBe('text');
  });
});
