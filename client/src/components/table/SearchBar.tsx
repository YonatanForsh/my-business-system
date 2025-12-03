interface SearchBarProps {
    filter: string
    setFilter: (value: string) => void
    placeHolder?: string
}

export const SearchBar = ({ filter, setFilter, placeHolder }: SearchBarProps) => (
    <input
      type="text"
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
      placeholder={placeHolder || "הקלד שם לחיפוש..."}
    />
);
