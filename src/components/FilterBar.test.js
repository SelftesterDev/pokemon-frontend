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
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  const renderFilterBar = () => {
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

  it('labels the name search input "Search by Pokemon Name:"', () => {
    renderFilterBar();

    expect(container.querySelector('label[for="name-filter"]').textContent).toBe('Search by Pokemon Name:');
  });

  it('keeps the name label associated with the name input', () => {
    renderFilterBar();

    expect(container.querySelector('input#name-filter')).not.toBeNull();
  });
});
