import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

test('name search label reads Search by Pokemon Name: and labels the name input', () => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(
      <FilterBar filters={{ name: '', type: '', legendary: '' }} types={[]} onFilterChange={() => {}} onClearFilters={() => {}} />
    );
  });
  expect(container.querySelector('label[for="name-filter"]').textContent.trim()).toBe('Search by Pokemon Name:');
  expect(container.querySelector('#name-filter')).not.toBeNull();
  act(() => root.unmount());
  container.remove();
});
