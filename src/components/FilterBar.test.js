import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

describe('FilterBar', () => {
  let container;
  let root;

  beforeAll(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
  });

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root.render(
        <FilterBar
          filters={{ name: '', type: '', legendary: '' }}
          types={[]}
          onFilterChange={() => {}}
          onClearFilters={() => {}}
        />
      );
    });
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  test('name filter label reads "Search by Pokemon Name:"', () => {
    const label = container.querySelector('label[for="name-filter"]');
    expect(label.textContent.trim()).toBe('Search by Pokemon Name:');
  });

  test('name filter label targets the name input', () => {
    expect(container.querySelector('#name-filter')).not.toBeNull();
  });
});
