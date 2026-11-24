
import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix the default map marker icon
const markerIcon = new L.Icon({
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// Detect clicks on the map
function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(event) {
      onLocationSelect({
        latitude: event.latlng.lat,
        longitude: event.latlng.lng,
      });
    },
  });

  return null;
}

// Main location picker
export default function LocationPicker({ onLocationSelect }) {
  const [position, setPosition] = useState(null);

  function handleMapClick(location) {
    setPosition([location.latitude, location.longitude]);
    onLocationSelect(location);
  }

  return (
    <div>
      <h3>Select Complaint Location</h3>
      <p>Click anywhere on the map to mark the issue location.</p>

      <MapContainer
        center={[11.0168, 76.9558]}
        zoom={13}
        style={{
          height: "350px",
          width: "100%",
          borderRadius: "12px",
        }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler onLocationSelect={handleMapClick} />

        {position && (
          <Marker position={position} icon={markerIcon} />
        )}
      </MapContainer>

      {position && (
        <p>
          Selected location: {position[0].toFixed(6)},
          {" "}{position[1].toFixed(6)}
        </p>
      )}
    </div>
  );
}
