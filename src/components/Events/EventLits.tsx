import type { Event } from "./type";
import "./events.css"

type Props = {
  events: Event[];
  onEdit: (event: Event) => void;
  onDelete: (id: number) => void;
};

export default function EventList({ events, onEdit, onDelete }: Props) {
  return (
    <ul className="event-list">
      {events.map(evt => (
        <li className="event-item" key={evt.id}>
          {evt.name} - {evt.date} {evt.time} @ {evt.location}
          <div className="event-actions">
            <button className="event-button edit" onClick={() => onEdit(evt)}>Edit</button>
            <button className="event-button delete" onClick={() => onDelete(evt.id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
