import { useState, useEffect } from "react";
import type { Event } from "./type";

export function useEvents() {
  const [events, setEvents] = useState<Event[]>(() => {
    const saved = localStorage.getItem("events");
    return saved ? (JSON.parse(saved) as Event[]) : [];
  });

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const addEvent = (event: Event) => setEvents(prev => [...prev, event]);

  const updateEvent = (event: Event) =>
    setEvents(prev => prev.map(e => (e.id === event.id ? event : e)));

  const deleteEvent = (id: number) =>
    setEvents(prev => prev.filter(e => e.id !== id));

  return { events, addEvent, updateEvent, deleteEvent };
}
