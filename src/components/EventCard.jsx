import './EventCard.css'

function EventCard({ event, onViewDetails }) {
  return (
    <div className="event-card glass-card">
      {event.image && (
        <div className="event-card-banner">
          <img src={event.image} alt={event.name} />
        </div>
      )}
      <div className="event-card-content">
        <div className="event-type">{event.type}</div>
        <h3 className="event-name">{event.name}</h3>
        <div className="event-details">
          <span className="event-date">{event.date}</span>
          <span className="event-venue">{event.venue}</span>
        </div>
        <button className="view-details-btn" onClick={() => onViewDetails(event)}>
          View Details
        </button>
      </div>
    </div>
  )
}

export default EventCard
