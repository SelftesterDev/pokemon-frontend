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
  test('labels the name search input "Search by Pokemon Name:"', () => {
    expect(renderFilterBar()).toContain('Search by Pokemon Name:');
  });

  test('keeps the name label bound to the name input', () => {
    expect(renderFilterBar()).toContain('for="name-filter"');
  });

  test('does not show the old "Search by Name:" label', () => {
    expect(renderFilterBar()).not.toContain('Search by Name:');
  });
});
