// src/pages/MapPage.jsx
import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* Fix Leaflet default icon */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

/* ------------------- HARD-CODED DATA ------------------- */

// State approximate centers and radius (km) for circles
const statesData = {
  Delhi: { lat: 28.7041, lng: 77.1025, radius: 60, count: 120 },
  Maharashtra: { lat: 19.7515, lng: 75.7139, radius: 400, count: 90 },
  Kerala: { lat: 10.8505, lng: 76.2711, radius: 200, count: 40 },
  Karnataka: { lat: 15.3173, lng: 75.7139, radius: 300, count: 95 },
  TamilNadu: { lat: 11.1271, lng: 78.6569, radius: 250, count: 70 },
  WestBengal: { lat: 22.9868, lng: 87.855, radius: 250, count: 110 },
  Gujarat: { lat: 22.2587, lng: 71.1924, radius: 300, count: 60 },
  MadhyaPradesh: { lat: 23.4733, lng: 77.947, radius: 350, count: 80 },
  Rajasthan: { lat: 27.0238, lng: 74.2179, radius: 400, count: 45 },
  Punjab: { lat: 31.1471, lng: 75.3412, radius: 150, count: 30 },
  Haryana: { lat: 29.0588, lng: 76.0856, radius: 150, count: 55 },
  Telangana: { lat: 17.1232, lng: 79.2088, radius: 200, count: 85 },
  AndhraPradesh: { lat: 15.9129, lng: 79.7400, radius: 300, count: 70 },
  Odisha: { lat: 20.9517, lng: 85.0985, radius: 250, count: 35 },
  Bihar: { lat: 25.0961, lng: 85.3131, radius: 250, count: 50 },
  UttarPradesh: { lat: 26.8467, lng: 80.9462, radius: 350, count: 90 },
  Jharkhand: { lat: 23.3441, lng: 85.3096, radius: 200, count: 25 },
  Assam: { lat: 26.2006, lng: 92.9376, radius: 250, count: 20 },
  Chhattisgarh: { lat: 21.2787, lng: 81.8661, radius: 250, count: 30 },
  Goa: { lat: 15.2993, lng: 74.1240, radius: 70, count: 10 },
  HimachalPradesh: { lat: 31.1048, lng: 77.1734, radius: 150, count: 18 },
  Uttarakhand: { lat: 30.0668, lng: 79.0193, radius: 150, count: 15 },
  Tripura: { lat: 23.9408, lng: 91.9882, radius: 80, count: 8 },
  Meghalaya: { lat: 25.4670, lng: 91.3662, radius: 100, count: 10 },
  Manipur: { lat: 24.6637, lng: 93.9063, radius: 100, count: 12 },
  Nagaland: { lat: 26.1584, lng: 94.5624, radius: 120, count: 7 },
  Mizoram: { lat: 23.1645, lng: 92.9376, radius: 100, count: 6 },
  Sikkim: { lat: 27.5330, lng: 88.5122, radius: 80, count: 5 },
};

/* Predefined major city issues per state (for State view) */
const stateCities = {
  Delhi: [{ name: "Delhi", lat: 28.7041, lng: 77.1025, count: 120 }],
  Maharashtra: [
    { name: "Mumbai", lat: 19.076, lng: 72.8777, count: 90 },
    { name: "Pune", lat: 18.5204, lng: 73.8567, count: 55 },
  ],
  Karnataka: [
    { name: "Bengaluru", lat: 12.9716, lng: 77.5946, count: 95 },
    { name: "Mysuru", lat: 12.2958, lng: 76.6394, count: 40 },
  ],
  TamilNadu: [
    { name: "Chennai", lat: 13.0827, lng: 80.2707, count: 70 },
    { name: "Coimbatore", lat: 11.0168, lng: 76.9558, count: 30 },
  ],
  // ...add other states similarly if needed
};

/* ------------------- UTILITY ------------------- */
function getColor(count) {
  if (count > 100) return "red";
  if (count > 50) return "yellow";
  return "green";
}

/* ------------------- COMPONENT ------------------- */
export default function MapPage() {
  const mapRef = useRef(null);
  const leafletMapRef = useRef(null);
  const stateLayerRef = useRef(null);
  const cityLayerRef = useRef(null);
  const [mode, setMode] = useState("All");
  const [selectedState, setSelectedState] = useState("");
  const [radius, setRadius] = useState(50);
  const [currentPos, setCurrentPos] = useState(null);

  /* Initialize map */
  useEffect(() => {
    if (!mapRef.current || leafletMapRef.current) return;

    const map = L.map(mapRef.current).setView([20.5937, 78.9629], 5);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    stateLayerRef.current = L.layerGroup().addTo(map);
    cityLayerRef.current = L.layerGroup().addTo(map);
    leafletMapRef.current = map;

    // Geolocation
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const latlng = [pos.coords.latitude, pos.coords.longitude];
          setCurrentPos(latlng);
          L.marker(latlng)
            .addTo(map)
            .bindPopup("📍 You are here")
            .openPopup();
        },
        () => {}
      );
    }

    return () => map.remove();
  }, []);

  /* Draw states or city issues */
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;
    stateLayerRef.current.clearLayers();
    cityLayerRef.current.clearLayers();

    if (mode === "All") {
      // Draw all state circles
      Object.keys(statesData).forEach((state) => {
        const s = statesData[state];
        L.circle([s.lat, s.lng], {
          radius: s.radius * 1000,
          color: getColor(s.count),
          fillColor: getColor(s.count),
          fillOpacity: 0.4,
          weight: 1,
        })
          .bindPopup(`${state}: ${s.count} reports`)
          .on("click", () => {
            setMode("State");
            setSelectedState(state);
          })
          .addTo(stateLayerRef.current);
      });
      map.setView(currentPos || [20.5937, 78.9629], 5);
    } else if (mode === "State" && selectedState) {
      const state = selectedState;
      const cities = stateCities[state] || [];
      cities.forEach((city) => {
        L.circle([city.lat, city.lng], {
          radius: radius * 1000,
          color: getColor(city.count),
          fillColor: getColor(city.count),
          fillOpacity: 0.5,
          weight: 1,
        })
          .bindPopup(`${city.name}: ${city.count} reports`)
          .addTo(cityLayerRef.current);
      });

      // Zoom to state center
      if (statesData[state]) {
        const { lat, lng } = statesData[state];
        map.setView([lat, lng], 6);
      }
    }
  }, [mode, selectedState, radius, currentPos]);

  return (
    <div className="w-full h-screen flex flex-col">
      {/* Controls */}
      <div className="flex p-4 gap-4 items-center bg-gray-100 shadow z-30">
        <label className="text-sm font-semibold">View:</label>
        <select
          value={mode}
          onChange={(e) => {
            setMode(e.target.value);
            setSelectedState("");
          }}
          className="border rounded p-2"
        >
          <option value="All">All</option>
          <option value="State">State</option>
        </select>

        {mode === "State" && (
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="border rounded p-2"
          >
            <option value="">Select State</option>
            {Object.keys(statesData).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        )}

        {mode === "State" && (
          <div className="flex items-center gap-2 ml-6">
            <label className="text-sm">Radius: <strong>{radius} km</strong></label>
            <input
              type="range"
              min="10"
              max="100"
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="w-48"
            />
          </div>
        )}
      </div>

      {/* Map + Legend */}
      <div className="relative flex-grow">
        <div ref={mapRef} className="absolute inset-0" />
        <div
          className="absolute bottom-4 right-4 bg-white/95 p-3 rounded shadow-lg z-50"
          style={{ minWidth: 150 }}
        >
          <div className="text-sm font-semibold mb-2">Reports Density</div>
          <div className="flex items-center gap-2 text-sm mb-1">
            <span style={{ width: 14, height: 14, background: "red", display: "inline-block" }} />
            <span>High (100+)</span>
          </div>
          <div className="flex items-center gap-2 text-sm mb-1">
            <span style={{ width: 14, height: 14, background: "yellow", display: "inline-block" }} />
            <span>Medium (50–100)</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span style={{ width: 14, height: 14, background: "green", display: "inline-block" }} />
            <span>Low (&lt;50)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
