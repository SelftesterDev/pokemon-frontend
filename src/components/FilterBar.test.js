import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

const markup = renderToStaticMarkup(
  <FilterBar
    filters={{ name: '', type: '', legendary: '' }}
    types={[]}
    onFilterChange={() => {}}
    onClearFilters={() => {}}
  />
);

describe('FilterBar name search', () => {
  it('labels the name input "Search by Pokemon Name:" bound to name-filter', () => {
    expect(markup).toMatch(/<label[^>]*for="name-filter"[^>]*>Search by Pokemon Name:<\/label>/);
  });

  it('no longer shows the old "Search by Name:" label', () => {
    expect(markup).not.toContain('Search by Name:');
  });

  it('renders the input with id name-filter that the label points to', () => {
    expect(markup).toMatch(/<input[^>]*id="name-filter"/);
  });
});
