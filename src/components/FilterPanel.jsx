import { useState } from 'react'

export default function FilterPanel({
  open,
  setOpen,
  filters,
  setFilters,
  light
}) {
  const [artistOpen, setArtistOpen] = useState(true)
  const [locationOpen, setLocationOpen] = useState(false)
  const [yearsOpen, setYearsOpen] = useState(false)

  const clearFilters = () => {
    setFilters({
      artist: '',
      location: '',
      from: '',
      to: ''
    })
  }

  return (
    <div
      className={`filter-panel ${open ? 'active' : ''} ${
        light ? 'light-panel' : ''
      }`}
    >
      <div className="filter-header">
        <span
          className="close-filter"
          onClick={() => setOpen(false)}
        >
          ✕
        </span>
      </div>

      {/* ARTIST */}

      <div className="filter-section">
        <div
          className="filter-title"
          onClick={() => setArtistOpen(!artistOpen)}
        >
          ARTIST
          <span className="toggle">
            {artistOpen ? '−' : '+'}
          </span>
        </div>

        {artistOpen && (
          <div className="filter-content">
            <input
              type="text"
              placeholder="Select the artist"
              value={filters.artist}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  artist: e.target.value
                })
              }
            />
          </div>
        )}
      </div>

      {/* LOCATION */}

      <div className="filter-section">
        <div
          className="filter-title"
          onClick={() => setLocationOpen(!locationOpen)}
        >
          LOCATION
          <span className="toggle">
            {locationOpen ? '−' : '+'}
          </span>
        </div>

        {locationOpen && (
          <div className="filter-content">
            <input
              type="text"
              placeholder="Select the location"
              value={filters.location}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  location: e.target.value
                })
              }
            />
          </div>
        )}
      </div>

      {/* YEARS */}

      <div className="filter-section">
        <div
          className="filter-title"
          onClick={() => setYearsOpen(!yearsOpen)}
        >
          YEARS
          <span className="toggle">
            {yearsOpen ? '−' : '+'}
          </span>
        </div>

        {yearsOpen && (
          <div className="filter-content years">
            <input
              type="number"
              placeholder="From"
              value={filters.from}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  from: e.target.value
                })
              }
            />

            <span className="dash">-</span>

            <input
              type="number"
              placeholder="To"
              value={filters.to}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  to: e.target.value
                })
              }
            />
          </div>
        )}
      </div>

      <div className="filter-actions">
        <button onClick={() => setOpen(false)}>
          SHOW THE RESULTS
        </button>

        <button onClick={clearFilters}>
          CLEAR
        </button>
      </div>
    </div>
  )
}