import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

const renderFilterBar = () => renderToStaticMarkup(
  <FilterBar
    filters={{ name: '', type: '', legendary: '' }}
    types={[]}
    onFilterChange={() => {}}
    onClearFilters={() => {}}
  />
);

test('search label reads "Search by Pokemon Name:"', () => {
  expect(renderFilterBar()).toContain('Search by Pokemon Name:');
});

test('search label stays bound to the name input', () => {
  const markup = renderFilterBar();

  expect(markup).toContain('for="name-filter"');
  expect(markup).toContain('id="name-filter"');
});
