interface SearchBarProps {
    filter: string
    setFilter: (value: string) => void
}

export const SearchBar = ({ filter, setFilter }: SearchBarProps) => (
    <input
      type="text"
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
      placeholder="הקלד שם לחיפוש..."
    />
);
