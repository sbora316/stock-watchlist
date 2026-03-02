import { useState } from "react";

interface SearchBarProps {
  onSearch: (symbol: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState<string>("");
  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.toUpperCase());
      setQuery("");
    }
  };

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          placeholder="Search ticker (e.g. AAPL, TSLA)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
        ></input>
        <button type="submit" className="btn btn-primary">
          Add to Watchlist
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
