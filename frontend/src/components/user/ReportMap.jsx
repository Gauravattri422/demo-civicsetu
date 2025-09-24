import React from "react";
import { motion } from "framer-motion";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import mockData from "../../mockData"; // Import your mock data


export default function ReportMap() {
  // Map priority to marker colors
  const priorityColorMap = {
    low: "#4CAF50",       // bright green
    medium: "#FF9800",    // bright orange
    high: "#F44336",      // bright red
    critical: "#9C27B0",  // purple
    normal: "#2196F3",    // vibrant blue (like your uploaded image)
  };

  // Function to create colored SVG markers
  const createColoredIcon = (color = "red") => {
    return L.divIcon({
      className: "",
      html: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="30" height="40" fill="${color}">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zM12 11.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
        </svg>
      `,
      iconSize: [30, 40],
      iconAnchor: [15, 40],
      popupAnchor: [0, -40],
    });
  };


  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-md p-3"
    >
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Issues Map</h2>
      <div className="rounded-lg overflow-hidden">
        <MapContainer
          center={[20.5937, 78.9629]} // India lat/lng as default
          zoom={5}
          style={{ height: "400px", width: "100%" }}
          className="rounded-lg"
        >
          <TileLayer
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          {mockData.map((issue) => {
            const color = priorityColorMap[issue.priority.toLowerCase()] || "blue";
            return (
              <Marker
                key={issue.id}
                position={[issue.lat, issue.lng]}
                icon={createColoredIcon(color)}
              >
                <Popup>
                  <strong>{issue.title}</strong> <br />
                  Category: {issue.category} <br />
                  Status: {issue.status} <br />
                  Priority: {issue.priority}
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </motion.div>
  );
}
