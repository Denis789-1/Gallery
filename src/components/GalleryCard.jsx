export default function GalleryCard({ painting }) {
  return (
    <div className="card">
      <img src={painting.image} alt={painting.title} />

      <div className="card-info default">
        <div className="card-title">{painting.title}</div>
        <div className="card-year">{painting.year}</div>
      </div>

      <div className="card-info hover">
        <div className="card-hover-text">
          <div className="card-author">{painting.author}</div>
          <div className="card-museum">{painting.museum}</div>
        </div>

        <div className="card-arrow">→</div>
      </div>
    </div>
  )
}