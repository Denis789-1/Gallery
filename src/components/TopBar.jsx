export default function TopBar({
  search,
  setSearch,
  setFilterOpen
}) {
  return (
    <div className="top-bar">
      <div className="search-wrapper">
        <svg
          className="search-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="7" />
          <line x1="20" y1="20" x2="16.65" y2="16.65" />
        </svg>

        <input
          className="search"
          placeholder="Painting title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <button
        className="filter-btn"
        onClick={() => setFilterOpen(true)}
      >
        ☰
      </button>
    </div>
  )
}