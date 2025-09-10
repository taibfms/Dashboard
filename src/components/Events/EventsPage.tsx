import  { useState } from "react";
import type { Event } from "./type";
import { useEvents } from "./useEvents";
import EventForm from "./EventForm";
import EventList from "./EventLits";
import "./events.css"

export default function EventsPage() {
  const { events, addEvent, updateEvent, deleteEvent } = useEvents();
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  return (
    <div className="events-page">
      <h2>Events</h2>
      <EventForm
        addEvent={addEvent}
        updateEvent={updateEvent}
        editingEvent={editingEvent}
        cancelEdit={() => setEditingEvent(null)}
      />
      <h3>Saved Events</h3>
      <EventList
        events={events}
        onEdit={evt => setEditingEvent(evt)}
        onDelete={deleteEvent}
      />
    </div>
  );
}