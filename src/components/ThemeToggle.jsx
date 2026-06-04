export default function ThemeToggle({
  light,
  setLight,
  filterOpen
}) {

  return (
    <div
      className={`theme-toggle ${
        filterOpen ? 'hidden-toggle' : ''
      }`}
      onClick={() => setLight(!light)}
    >

      {light ? (

        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path
            d="M21 12.5A9 9 0 1 1 11.5 3
            7 7 0 0 0 21 12.5z"
          />
        </svg>

      ) : (

        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <circle cx="12" cy="12" r="5" />

          <g
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="12" y1="1" x2="12" y2="4" />
            <line x1="12" y1="20" x2="12" y2="23" />
            <line x1="1" y1="12" x2="4" y2="12" />
            <line x1="20" y1="12" x2="23" y2="12" />
            <line x1="4.2" y1="4.2" x2="6.5" y2="6.5" />
            <line x1="17.5" y1="17.5" x2="19.8" y2="19.8" />
            <line x1="4.2" y1="19.8" x2="6.5" y2="17.5" />
            <line x1="17.5" y1="6.5" x2="19.8" y2="4.2" />
          </g>

        </svg>

      )}
    </div>
  )
}