import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

const render = () => renderToStaticMarkup(
  <FilterBar filters={{ name: '', type: '', legendary: '' }} types={[]} onFilterChange={() => {}} onClearFilters={() => {}} />
);

test('name filter label reads "Search by Pokemon Name:"', () => {
  expect(render()).toContain('>Search by Pokemon Name:</label>');
});

test('old name filter label text is gone', () => {
  expect(render()).not.toContain('Search by Name:');
});

test('name filter label stays bound to the name input', () => {
  const html = render();
  expect(html).toContain('for="name-filter"');
  expect(html).toContain('id="name-filter"');
});
