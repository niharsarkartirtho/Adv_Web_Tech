export type SortOption = 'default' | 'name' | 'gpa';

export const SortControls = ({ sortOption, onSortChange }: {
  sortOption: SortOption;
  onSortChange: (option: SortOption) => void;
}) => (
  <div className="sort_controls" aria-label="Sort students">
    <button type="button" className={sortOption === 'name' ? 'active' : ''} onClick={() => onSortChange('name')}>
      Name (A–Z)
    </button>
    <button type="button" className={sortOption === 'gpa' ? 'active' : ''} onClick={() => onSortChange('gpa')}>
      GPA (high to low)
    </button>
    <button type="button" className={sortOption === 'default' ? 'active' : ''} onClick={() => onSortChange('default')}>
      Default order
    </button>
  </div>
);
