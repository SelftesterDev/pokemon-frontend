import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

const renderFilterBar = () => renderToStaticMarkup(
  <FilterBar
    filters={{ name: '', type: '', legendary: '' }}
    types={[]}
    onFilterChange={() => {}}
    onClearFilters={() => {}}
  />
);

test('renders the search label "Search by Pokemon Name:"', () => {
  expect(renderFilterBar()).toContain('Search by Pokemon Name:');
});

test('label htmlFor and input id both point at name-filter', () => {
  const html = renderFilterBar();
  expect(html).toContain('for="name-filter"');
  expect(html).toContain('id="name-filter"');
});

test('does not render the old label "Search by Name:"', () => {
  expect(renderFilterBar()).not.toContain('Search by Name:');
});
