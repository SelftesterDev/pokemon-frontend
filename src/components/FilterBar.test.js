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
  test('shows "Search by Pokemon Name:" as the label text', () => {
    expect(renderFilterBar()).toContain('Search by Pokemon Name:');
  });

  test('no longer shows the old "Search by Name:" label text', () => {
    expect(renderFilterBar()).not.toContain('Search by Name:');
  });

  test('keeps the label bound to the name input', () => {
    const markup = renderFilterBar();
    expect(markup).toContain('for="name-filter"');
    expect(markup).toContain('id="name-filter"');
  });
});
