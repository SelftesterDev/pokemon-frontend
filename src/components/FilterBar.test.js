/** @jest-environment node */
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

const render = () =>
  renderToStaticMarkup(
    <FilterBar
      filters={{ name: '', type: '', legendary: '' }}
      types={[]}
      onFilterChange={() => {}}
      onClearFilters={() => {}}
    />
  );

describe('FilterBar name search label', () => {
  test('shows "Search by Pokemon Name:"', () => {
    expect(render()).toContain('Search by Pokemon Name:');
  });

  test('no longer shows "Search by Name:"', () => {
    expect(render()).not.toContain('Search by Name:');
  });

  test('label stays associated with the name input', () => {
    const markup = render();
    expect(markup).toContain('for="name-filter"');
    expect(markup).toContain('id="name-filter"');
  });
});
