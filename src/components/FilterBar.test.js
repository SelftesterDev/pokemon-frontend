import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

const emptyFilters = { name: '', type: '', legendary: '' };

const renderFilterBar = () =>
  renderToStaticMarkup(
    <FilterBar
      filters={emptyFilters}
      types={[]}
      onFilterChange={() => {}}
      onClearFilters={() => {}}
    />
  );

describe('FilterBar name search label', () => {
  test('renders the label text "Search by Pokemon Name:"', () => {
    expect(renderFilterBar()).toContain('Search by Pokemon Name:');
  });

  test('does not render the old label text "Search by Name:"', () => {
    expect(renderFilterBar()).not.toContain('Search by Name:');
  });

  test('label htmlFor and input id both point at "name-filter"', () => {
    const markup = renderFilterBar();
    expect(markup).toContain('for="name-filter"');
    expect(markup).toContain('id="name-filter"');
  });
});
