import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

describe('FilterBar', () => {
  let container;
  let root;

  const render = () => {
    act(() => {
      root.render(
        <FilterBar
          filters={{ name: '', type: '', legendary: '' }}
          types={['Fire']}
          onFilterChange={() => {}}
          onClearFilters={() => {}}
        />
      );
    });
  };

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it('labels the name search input as "Search by Pokemon Name:"', () => {
    render();

    const label = container.querySelector("label[for='name-filter']");
    expect(label.textContent.trim()).toBe('Search by Pokemon Name:');
    expect(container.querySelector('input#name-filter')).not.toBeNull();
  });

  it('keeps the type and legendary filter labels unchanged', () => {
    render();

    const typeLabel = container.querySelector("label[for='type-filter']");
    const legendaryLabel = container.querySelector("label[for='legendary-filter']");
    expect(typeLabel.textContent.trim()).toBe('Filter by Type:');
    expect(legendaryLabel.textContent.trim()).toBe('Legendary Status:');
  });
});
