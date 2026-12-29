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
  it('reads "Search by Pokemon Name:"', () => {
    const markup = renderFilterBar();

    expect(markup).toContain('Search by Pokemon Name:');
    expect(markup).not.toContain('Search by Name:');
  });

  it('binds the label to the name input', () => {
    const markup = renderFilterBar();

    expect(markup).toContain('for="name-filter"');
    expect(markup).toContain('id="name-filter"');
  });
});
