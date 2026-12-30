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
  it('shows the label "Search by Pokemon Name:"', () => {
    expect(render()).toContain('Search by Pokemon Name:');
  });

  it('no longer shows the old label "Search by Name:"', () => {
    expect(render()).not.toContain('Search by Name:');
  });

  it('keeps the label bound to the name input', () => {
    const markup = render();
    expect(markup).toContain('for="name-filter"');
    expect(markup).toContain('id="name-filter"');
  });
});
