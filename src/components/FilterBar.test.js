import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

describe('FilterBar search label', () => {
  let container;
  let root;

  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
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

  test('label text is exactly "Search by Pokemon Name:"', () => {
    const label = container.querySelector('label[for="name-filter"]');

    expect(label.textContent.trim()).toBe('Search by Pokemon Name:');
  });

  test('label htmlFor still binds to the name input', () => {
    const label = container.querySelector('label[for="name-filter"]');

    expect(document.getElementById(label.htmlFor).tagName).toBe('INPUT');
  });
});
