import React, { useState, useEffect } from "react";
import type { Event } from "./type";

type Props = {
  addEvent: (event: Event) => void;
  updateEvent: (event: Event) => void;
  editingEvent?: Event | null;
  cancelEdit: () => void;
};

export default function EventForm({
  addEvent,
  updateEvent,
  editingEvent,
  cancelEdit
}: Props) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    if (editingEvent) {
      setName(editingEvent.name);
      setDate(editingEvent.date);
      setTime(editingEvent.time);
      setLocation(editingEvent.location);
    }
  }, [editingEvent]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEvent: Event = {
      id: editingEvent ? editingEvent.id : Date.now(),
      name,
      date,
      time,
      location
    };
    if (editingEvent) updateEvent(newEvent);
    else addEvent(newEvent);

    setName(""); setDate(""); setTime(""); setLocation("");
  };

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <input className="event-input" type="text" placeholder="Event Name" value={name} onChange={e => setName(e.target.value)} required />
      <input className="event-input" type="date" value={date} onChange={e => setDate(e.target.value)} required />
      <input className="event-input" type="time" value={time} onChange={e => setTime(e.target.value)} required />
      <input className="event-input" type="text" placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} required />
      <button className="event-button" type="submit">{editingEvent ? "Update" : "Add"}</button>
      {editingEvent && <button className="event-button cancel" type="button" onClick={cancelEdit}>Cancel</button>}
    </form>
  );
}
