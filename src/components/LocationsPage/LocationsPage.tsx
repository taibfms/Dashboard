import { useState, useEffect } from "react";
import LocationForm from "./LocationsForm";
import LocationList from "./LocationList";
import "./locations.css"

export type Location = {
  id: number;
  street: string;
  neighborhood: string;
  postalCode: string;
  city: string;
  country: string;
};

export default function LocationsPage() {
  const [locations, setLocations] = useState<Location[]>(() => {
    const saved = localStorage.getItem("locations");
    return saved ? JSON.parse(saved) : [];
  });
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);

  useEffect(() => {
    localStorage.setItem("locations", JSON.stringify(locations));
  }, [locations]);

  const addLocation = (loc: Location) => setLocations([...locations, loc]);
  const updateLocation = (loc: Location) => {
    setLocations(locations.map(l => (l.id === loc.id ? loc : l)));
    setEditingLocation(null);
  };
  const handleEdit = (loc: Location) => setEditingLocation(loc);
  const handleDelete = (id: number) => setLocations(locations.filter(l => l.id !== id));
  const cancelEdit = () => setEditingLocation(null);

  return (
  <div className="locations-page">
      <h2>Locations</h2>
      <LocationForm 
        addLocation={addLocation} 
        updateLocation={updateLocation} 
        editingLocation={editingLocation} 
        cancelEdit={cancelEdit} 
      />
      <h3>Saved Locations</h3>
      <LocationList 
        locations={locations} 
        onEdit={handleEdit} 
        onDelete={handleDelete} 
      />
    </div>
  );
}
