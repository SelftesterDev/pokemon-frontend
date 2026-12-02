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
  it('shows "Search by Pokemon Name:" bound to the name input', () => {
    const markup = renderFilterBar();

    expect(markup).toMatch(
      /<label for="name-filter"[^>]*>Search by Pokemon Name:<\/label>/
    );
    expect(markup).toContain('id="name-filter"');
  });

  it('does not show the old "Search by Name:" text', () => {
    expect(renderFilterBar()).not.toContain('Search by Name:');
  });
});
