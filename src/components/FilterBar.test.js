import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

const html = renderToStaticMarkup(
  <FilterBar
    filters={{ name: '', type: '', legendary: '' }}
    types={[]}
    onFilterChange={() => {}}
    onClearFilters={() => {}}
  />
);

describe('FilterBar name search label', () => {
  test('labels the name input as "Search by Pokemon Name:"', () => {
    expect(html).toMatch(/<label for="name-filter" class="filter-label">Search by Pokemon Name:<\/label>/);
  });

  test('keeps the label bound to the name input', () => {
    expect(html).toContain('<input id="name-filter"');
  });

  test('no longer shows the old "Search by Name:" label', () => {
    expect(html).not.toContain('Search by Name:');
  });
});
