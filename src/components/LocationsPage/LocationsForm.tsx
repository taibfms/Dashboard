import { useState, useEffect } from "react";
import { type Location } from "./LocationsPage";
import "./locations.css"

type Props = {
  addLocation: (loc: Location) => void;
  updateLocation: (loc: Location) => void;
  editingLocation?: Location | null;
  cancelEdit: () => void;
};

export default function LocationForm({ addLocation, updateLocation, editingLocation, cancelEdit }: Props) {
  const [street, setStreet] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  useEffect(() => {
    if (editingLocation) {
      setStreet(editingLocation.street);
      setNeighborhood(editingLocation.neighborhood);
      setPostalCode(editingLocation.postalCode);
      setCity(editingLocation.city);
      setCountry(editingLocation.country);
    }
  }, [editingLocation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLoc: Location = {
      id: editingLocation ? editingLocation.id : Date.now(),
      street,
      neighborhood,
      postalCode,
      city,
      country,
    };
    if (editingLocation) updateLocation(newLoc);
    else addLocation(newLoc);

    setStreet(""); setNeighborhood(""); setPostalCode(""); setCity(""); setCountry("");
  };

  return (
     <form className="location-form" onSubmit={handleSubmit}>
      <input className="location-input" placeholder="Street" value={street} onChange={e => setStreet(e.target.value)} required />
      <input className="location-input" placeholder="Neighborhood" value={neighborhood} onChange={e => setNeighborhood(e.target.value)} required />
      <input className="location-input" placeholder="Postal Code" value={postalCode} onChange={e => setPostalCode(e.target.value)} required />
      <input className="location-input" placeholder="City" value={city} onChange={e => setCity(e.target.value)} required />
      <input className="location-input" placeholder="Country" value={country} onChange={e => setCountry(e.target.value)} required />
      <button className="location-button" type="submit">{editingLocation ? "Update" : "Add"}</button>
      {editingLocation && <button className="location-button cancel" type="button" onClick={cancelEdit}>Cancel</button>}
    </form>
  );
}
