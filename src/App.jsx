import { useEffect, useMemo, useState } from 'react'

import Gallery from './components/Gallery'
import TopBar from './components/TopBar'
import FilterPanel from './components/FilterPanel'
import ThemeToggle from './components/ThemeToggle'
import Pagination from './components/Pagination'

import paintings from './data/paintings'

export default function App() {

  const [light, setLight] = useState(false)

  const [search, setSearch] = useState('')

  const [filterOpen, setFilterOpen] = useState(false)

  const [filters, setFilters] = useState({
    artist: '',
    location: '',
    from: '',
    to: ''
  })

  useEffect(() => {

    if (light) {
      document.body.classList.add('light')
    } else {
      document.body.classList.remove('light')
    }

  }, [light])

  const filteredPaintings = useMemo(() => {

    return paintings.filter((painting) => {

      const titleMatch = painting.title
        .toLowerCase()
        .includes(search.toLowerCase())

      const artistMatch = filters.artist
        ? painting.author
            .toLowerCase()
            .includes(filters.artist.toLowerCase())
        : true

      const locationMatch = filters.location
        ? painting.museum
            .toLowerCase()
            .includes(filters.location.toLowerCase())
        : true

      const fromMatch = filters.from
        ? painting.year >= Number(filters.from)
        : true

      const toMatch = filters.to
        ? painting.year <= Number(filters.to)
        : true

      return (
        titleMatch &&
        artistMatch &&
        locationMatch &&
        fromMatch &&
        toMatch
      )

    })

  }, [search, filters])

  return (
    <>
      {filterOpen && (
        <div
          className="overlay"
          onClick={() => setFilterOpen(false)}
        />
      )}

      <div className="container">

        <ThemeToggle
          light={light}
          setLight={setLight}
          filterOpen={filterOpen}
        />

        <FilterPanel
          open={filterOpen}
          setOpen={setFilterOpen}
          filters={filters}
          setFilters={setFilters}
          light={light}
        />

        <TopBar
          search={search}
          setSearch={setSearch}
          setFilterOpen={setFilterOpen}
        />

        <Gallery paintings={filteredPaintings} />

        <Pagination />

      </div>
    </>
  )
}