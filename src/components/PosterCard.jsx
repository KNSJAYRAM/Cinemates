import './PosterCard.css'

function PosterCard({ film }) {
  return (
    <div className="poster-card">
      <div className="poster-container">
        <img src={film.poster} alt={film.title} loading="lazy" />
      </div>
      <div className="poster-info">
        <h3 className="poster-title">{film.title}</h3>
        <span className="poster-year">{film.year}</span>
      </div>
    </div>
  )
}

export default PosterCard
