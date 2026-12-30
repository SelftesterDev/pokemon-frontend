import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import FilterBar from './FilterBar';

test('name filter label reads Search by Pokemon Name: and targets the input', () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(<FilterBar filters={{ name: '', type: '', legendary: '' }} types={[]} onFilterChange={() => {}} onClearFilters={() => {}} />);
  });
  const label = container.querySelector('.filter-label');
  expect(label.textContent.trim()).toBe('Search by Pokemon Name:');
  expect(label.htmlFor).toBe('name-filter');
  act(() => root.unmount());
  container.remove();
});
