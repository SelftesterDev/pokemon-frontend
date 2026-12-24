import React from 'react';
import ReactDOM from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

describe('FilterBar name search label', () => {
  let container;
  let root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = ReactDOM.createRoot(container);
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

  test('label text is exactly "Search by Pokemon Name:"', () => {
    const label = container.querySelector('label[for="name-filter"]');
    expect(label).not.toBeNull();
    expect(label.textContent.trim()).toBe('Search by Pokemon Name:');
  });

  test('label is bound to the name input', () => {
    const label = container.querySelector('label[for="name-filter"]');
    const input = container.querySelector(`#${label.htmlFor}`);
    expect(input).not.toBeNull();
    expect(input.tagName).toBe('INPUT');
  });
});
