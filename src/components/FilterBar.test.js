import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

describe('FilterBar name search label', () => {
  const markup = renderToStaticMarkup(
    <FilterBar
      filters={{ name: '', type: '', legendary: '' }}
      types={[]}
      onFilterChange={() => {}}
      onClearFilters={() => {}}
    />
  );

  test('labels the search input "Search by Pokemon Name:"', () => {
    expect(markup).toContain('Search by Pokemon Name:');
  });

  test('keeps the label bound to the name input', () => {
    expect(markup).toContain('<label for="name-filter"');
    expect(markup).toContain('id="name-filter"');
  });

  test('does not show the old "Search by Name:" label', () => {
    expect(markup).not.toContain('Search by Name:');
  });
});
