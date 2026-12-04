import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

test('search label reads Search by Pokemon Name: and is bound to the name input', () => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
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
  const label = container.querySelector('label[for="name-filter"]');
  expect(label.textContent.trim()).toBe('Search by Pokemon Name:');
  expect(container.querySelector('input#name-filter')).not.toBeNull();
  act(() => root.unmount());
  container.remove();
});
