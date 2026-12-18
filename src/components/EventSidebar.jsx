import './EventSidebar.css'

function EventSidebar({ events }) {
  const duplicatedEvents = [...events, ...events]

  return (
    <div className="event-sidebar">
      <h3 className="event-sidebar-title">Live Events</h3>
      <div className="event-sidebar-scroll">
        <div className="event-sidebar-track">
          {duplicatedEvents.map((event, i) => (
            <div key={`${event.id}-${i}`} className="event-sidebar-item">
              <span className="event-sidebar-badge">{event.type}</span>
              <span className="event-sidebar-name">{event.name}</span>
              <span className="event-sidebar-date">{event.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default EventSidebar
