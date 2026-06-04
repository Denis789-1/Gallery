import GalleryCard from './GalleryCard'

export default function Gallery({ paintings }) {
  return (
    <div className="gallery">
      {paintings.map((painting, index) => (
        <GalleryCard key={index} painting={painting} />
      ))}
    </div>
  )
}