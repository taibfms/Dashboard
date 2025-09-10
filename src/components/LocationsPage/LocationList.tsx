
import { type Location } from "./LocationsPage";

type Props = {
  locations: Location[];
  onEdit: (loc: Location) => void;
  onDelete: (id: number) => void;
};

export default function LocationList({ locations, onEdit, onDelete }: Props) {
  return (
    <ul className="location-list">
      {locations.map(loc => (
        <li key={loc.id} className="location-item">
          <span>{loc.street}, {loc.neighborhood}, {loc.postalCode}, {loc.city}, {loc.country}</span>
          <div className="location-actions">
            <button className="location-button" onClick={() => onEdit(loc)}>Edit</button>
            <button className="location-button cancel" onClick={() => onDelete(loc.id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
