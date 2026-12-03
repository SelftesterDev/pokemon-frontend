import { renderToStaticMarkup } from 'react-dom/server';
import FilterBar from './FilterBar';

const getMarkup = () => renderToStaticMarkup(
  <FilterBar
    filters={{ name: '', type: '', legendary: '' }}
    types={[]}
    onFilterChange={() => {}}
    onClearFilters={() => {}}
  />
);

describe('FilterBar', () => {
  it('labels the name search input "Search by Pokemon Name:"', () => {
    const view = getMarkup();

    expect(view).toContain('>Search by Pokemon Name:</label>');
    expect(view).not.toContain('Search by Name:');
  });

  it('keeps the name label bound to the name input', () => {
    const view = getMarkup();

    expect(view).toContain('for="name-filter"');
    expect(view).toContain('id="name-filter"');
  });

  it('still renders the other filter labels', () => {
    const view = getMarkup();

    expect(view).toContain('>Filter by Type:</label>');
    expect(view).toContain('>Legendary Status:</label>');
  });
});
