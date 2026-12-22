import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

test('labels the name search input as Search by Pokemon Name:', () => {
  const markup = renderToStaticMarkup(
    <FilterBar filters={{ name: '', type: '', legendary: '' }} types={[]} onFilterChange={() => {}} onClearFilters={() => {}} />
  );
  expect(markup).toContain('Search by Pokemon Name:');
  expect(markup).toContain('for="name-filter"');
});
