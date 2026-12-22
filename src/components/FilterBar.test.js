import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

describe('FilterBar', () => {
  let container;
  let root;

  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  const render = () => {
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
    render();
    const label = container.querySelector('label[for="name-filter"]');
    expect(label.textContent.trim()).toBe('Search by Pokemon Name:');
  });

  test('name search label is bound to the name input', () => {
    render();
    expect(container.querySelector('#name-filter')).not.toBeNull();
  });
});
