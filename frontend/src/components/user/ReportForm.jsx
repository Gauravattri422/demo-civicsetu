// src/citizen/ReportForm.jsx
import { useEffect, useRef, useState, useContext } from "react";
import { motion } from "framer-motion";
import { Image } from "lucide-react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function ReportForm() {
  const [form, setForm] = useState({
    title: "",
    category: "Cleaning",
    description: "",
    file: null,
    country: "India",
    state: "",
    town: "",
    localAddress: "",
    lat: null,
    lng: null,
    priority: "Normal",
  });
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [pickerCenter, setPickerCenter] = useState([20.5937, 78.9629]);
  const [pickerZoom, setPickerZoom] = useState(16);
  const markerRef = useRef(null);
  // Reverse geocoding state
  const [address, setAddress] = useState(null); // raw Nominatim response
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [geocodeError, setGeocodeError] = useState(null);
  const [showAddressDetails, setShowAddressDetails] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setForm((prev) => ({ ...prev, lat: latitude, lng: longitude }));
        setPickerCenter([latitude, longitude]);
        setPickerZoom(17);
        setShowLocationPicker(true);
      },
      (error) => {
        console.error("Error fetching location:", error);
        // Fallback: open picker at last known form location or default
        const lat = form.lat ?? 20.5937;
        const lng = form.lng ?? 78.9629;
        setPickerCenter([lat, lng]);
        setPickerZoom(form.lat ? 15 : 5);
        setShowLocationPicker(true);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 }
    );
  };

  // Reverse geocode when lat/lng becomes available
  useEffect(() => {
    async function reverseGeocode(lat, lng) {
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`;
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`Geocode failed: ${res.status}`);
      return res.json();
    }

    const { lat, lng } = form;
    if (lat != null && lng != null) {
      setIsGeocoding(true);
      setGeocodeError(null);
      reverseGeocode(lat, lng)
        .then((data) => {
          setAddress(data);
          const a = data?.address || {};
          const detectedState = a.state || a.state_district || a.region || "";
          const detectedTown = a.city || a.town || a.village || a.suburb || a.neighbourhood || "";
          const detectedLocal = [a.road, a.neighbourhood, a.postcode]
            .filter(Boolean)
            .join(", ");
          setForm((prev) => ({
            ...prev,
            state: detectedState,
            town: detectedTown,
            localAddress: detectedLocal,
          }));
        })
        .catch((err) => setGeocodeError(err.message || "Failed to fetch address"))
        .finally(() => setIsGeocoding(false));
    }
  }, [form.lat, form.lng]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setForm({
      title: "",
      category: "Cleaning",
      description: "",
      file: null,
      country: "India",
      state: "",
      town: "",
      localAddress: "",
      lat: null,
      lng: null,
      priority: "Normal",
    });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-md p-6 space-y-4"
    >
      <h2 className="text-xl font-semibold text-gray-800">Report an Issue</h2>

      <motion.input
        whileFocus={{ scale: 1.02 }}
        type="text"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Issue Title"
        required
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <motion.select
        whileFocus={{ scale: 1.02 }}
        name="category"
        value={form.category}
        onChange={handleChange}
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option>Cleaning</option>
        <option>Repairs</option>
        <option>Infrastructure</option>
        <option>Other</option>
      </motion.select>

      <motion.textarea
        whileFocus={{ scale: 1.02 }}
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Describe the issue..."
        rows="3"
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <motion.button
        whileHover={{ scale: 1.01 }}
        type="button"
        onClick={handleLocation}
        className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg font-medium shadow-md hover:bg-gray-300 cursor-pointer"
      >
        Use My Location & Pick on Map
      </motion.button>

      {/* Address section: hidden until a location is set; show summary and optional details */}
      {form.lat == null || form.lng == null ? (
        <div className="text-sm text-gray-500 bg-gray-50 border rounded-lg px-3 py-2">
          Location not set. Use "Use My Location & Pick on Map" to auto-fill your address.
        </div>
      ) : (
        <div className="space-y-2">
          {isGeocoding ? (
            <div className="text-sm text-gray-600 bg-gray-50 border rounded-lg px-3 py-2">
              Fetching address…
            </div>
          ) : geocodeError ? (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {geocodeError}
            </div>
          ) : (
            <div className="text-sm bg-gray-50 border rounded-lg px-3 py-2">
              <div className="font-medium text-gray-800">Detected address</div>
              <div className="text-gray-600">
                {address?.display_name || [form.localAddress, form.town, form.state].filter(Boolean).join(", ")}
              </div>
              <button
                type="button"
                className="mt-2 text-blue-600 hover:underline text-xs"
                onClick={() => setShowAddressDetails((s) => !s)}
              >
                {showAddressDetails ? "Hide details" : "Show details"}
              </button>
            </div>
          )}

          {showAddressDetails && (
            <div className="grid grid-cols-1 gap-2">
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="State / Region"
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                name="town"
                value={form.town}
                onChange={handleChange}
                placeholder="City / Town / Village"
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                name="localAddress"
                value={form.localAddress}
                onChange={handleChange}
                placeholder="Street / Neighbourhood / Postcode"
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}
        </div>
      )}

      <motion.select
        whileFocus={{ scale: 1.02 }}
        name="priority"
        value={form.priority}
        onChange={handleChange}
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="Normal">Normal</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
        <option value="Critical">Critical</option>
      </motion.select>

      <motion.div
        whileHover={{ scale: 1.01 }}
        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 cursor-pointer hover:border-red-300"
      >
        <p className="block text-sm font-medium text-gray-700 mb-1">
          Upload Image
        </p>
        <div className="flex items-center gap-2">
          <Image className="h-8 w-8 text-gray-600" />
          <input
            type="file"
            name="file"
            onChange={handleChange}
            accept="image/*"
            className="w-full text-gray-600 cursor-pointer"
          />
        </div>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium shadow-md hover:bg-blue-700"
      >
        Submit Report
      </motion.button>

      {showLocationPicker && (
        <LocationPickerModal
          center={pickerCenter}
          zoom={pickerZoom}
          formLocation={{ lat: form.lat, lng: form.lng }}
          onClose={() => setShowLocationPicker(false)}
          onConfirm={(lat, lng) => {
            setForm((prev) => ({ ...prev, lat, lng }));
            setShowLocationPicker(false);
          }}
        />
      )}
    </motion.form>
  );
}

function LocationPickerModal({ center, zoom = 16, formLocation, onClose, onConfirm }) {
  // Custom marker icon for better visibility
  const icon = L.divIcon({
    className: "",
    html: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="34" height="46" fill="#2563eb">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zM12 11.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
      </svg>
    `,
    iconSize: [34, 46],
    iconAnchor: [17, 46],
  });

  // Component handling clicks and marker drag
  function ClickHandler({ setLatLng }) {
    useMapEvents({
      click(e) {
        setLatLng([e.latlng.lat, e.latlng.lng]);
      },
    });
    return null;
  }

  const [latLng, setLatLng] = useState(
    formLocation?.lat && formLocation?.lng ? [formLocation.lat, formLocation.lng] : center
  );

  useEffect(() => {
    setLatLng(
      formLocation?.lat && formLocation?.lng ? [formLocation.lat, formLocation.lng] : center
    );
  }, [center?.[0], center?.[1]]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h3 className="font-semibold">Choose exact location</h3>
          <button className="text-sm px-3 py-1 rounded-md border" onClick={onClose}>Close</button>
        </div>
        <div className="h-[60vh] w-full">
          <MapContainer center={latLng} zoom={zoom} style={{ height: "100%", width: "100%", zIndex: 100000 }} scrollWheelZoom>
            <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
            <ClickHandler setLatLng={setLatLng} />
            <Marker
              position={latLng}
              draggable
              eventHandlers={{ dragend: (e) => setLatLng([e.target.getLatLng().lat, e.target.getLatLng().lng]) }}
              icon={icon}
            />
          </MapContainer>
        </div>
        <div className="flex items-center justify-end gap-2 px-4 py-3 border-t bg-gray-50">
          <button className="px-4 py-2 rounded-md border" onClick={onClose}>Cancel</button>
          <button
            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
            onClick={() => onConfirm(latLng[0], latLng[1])}
          >
            Use This Location
          </button>
        </div>
      </div>
    </div>
  );
}
