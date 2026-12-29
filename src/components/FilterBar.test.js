import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

const renderFilterBar = () =>
  renderToStaticMarkup(
    <FilterBar
      filters={{ name: '', type: '', legendary: '' }}
      types={[]}
      onFilterChange={() => {}}
      onClearFilters={() => {}}
    />
  );

describe('FilterBar name search label', () => {
  test('labels the name input as "Search by Pokemon Name:"', () => {
    expect(renderFilterBar()).toContain(
      '<label for="name-filter" class="filter-label">Search by Pokemon Name:</label>'
    );
  });

  test('does not show the old "Search by Name:" label', () => {
    expect(renderFilterBar()).not.toContain('Search by Name:');
  });

  test('the label targets the name input id', () => {
    const markup = renderFilterBar();
    expect(markup).toContain('for="name-filter"');
    expect(markup).toContain('id="name-filter"');
  });
});
