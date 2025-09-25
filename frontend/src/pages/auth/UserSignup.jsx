import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Card } from '../../components/common/ui/card';
import { Input } from '../../components/common/ui/input';
import { Button } from '../../components/common/ui/button';
import { userSignup, storeAuth } from '../../api/auth';

// Minimal helper calls for OTP
async function sendOTP(phone) {
  const res = await fetch((import.meta.env.VITE_API_URL || 'http://localhost:3000') + '/api/auth/send-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'Failed to send OTP');
  return data;
}
async function verifyOTP(phone, code) {
  const res = await fetch((import.meta.env.VITE_API_URL || 'http://localhost:3000') + '/api/auth/verify-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, code })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'Failed to verify OTP');
  return data;
}

export default function UserSignup() {
  const [form, setForm] = useState({
    name: '',
    username: '',
    password: '',
    age: '',
    gender: 'prefer_not_to_say',
    phone: '+91',
    addressLine: '',
    state: '',
    city: '',
    zip: '',
    lat: null,
    lng: null
  });
  // OTP system temporarily disabled (placeholder mode)
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false); // We'll mark true after button click so form can submit
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showMap, setShowMap] = useState(false);
  const [pickerCenter, setPickerCenter] = useState([20.5937, 78.9629]);
  const [pickerZoom, setPickerZoom] = useState(5);
  const [geocoding, setGeocoding] = useState(false);
  const [geoError, setGeoError] = useState('');

  const normalizeIndianPhone = (raw) => {
    // Keep digits only
    let digits = raw.replace(/[^0-9]/g, '');
    // Strip leading 0s
    digits = digits.replace(/^0+/, '');
    // If starts with country code 91 keep remaining
    if (digits.startsWith('91')) {
      digits = digits.slice(2);
    }
    // Limit to 10 digits (Indian subscriber number)
    digits = digits.slice(0, 10);
    return '+91' + digits;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      return setForm(prev => ({ ...prev, phone: normalizeIndianPhone(value) }));
    }
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleLocation = () => {
    if (!navigator.geolocation) {
      setMessage('Geolocation not supported');
      return;
    }
    navigator.geolocation.getCurrentPosition(pos => {
      const { latitude, longitude } = pos.coords;
      setForm(prev => ({ ...prev, lat: latitude, lng: longitude }));
      setPickerCenter([latitude, longitude]);
      setPickerZoom(16);
      setShowMap(true);
    }, () => {
      setShowMap(true);
    });
  };

  useEffect(() => {
    async function reverseGeocode(lat, lng) {
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Reverse geocode failed');
      return res.json();
    }
    if (form.lat != null && form.lng != null) {
      setGeocoding(true);
      reverseGeocode(form.lat, form.lng)
        .then(data => {
          const a = data?.address || {};
          setForm(prev => ({
            ...prev,
            state: a.state || a.state_district || prev.state,
            city: a.city || a.town || a.village || prev.city,
            addressLine: prev.addressLine || [a.road, a.neighbourhood, a.postcode].filter(Boolean).join(', '),
            zip: a.postcode || prev.zip
          }));
        })
        .catch(err => setGeoError(err.message))
        .finally(() => setGeocoding(false));
    }
  }, [form.lat, form.lng]);

  const requestOTP = () => {
    // Placeholder: we don't call backend; just set flags
    if (!form.phone || form.phone === '+91') {
      setMessage('Enter phone first');
      return;
    }
    setOtpSent(true);
    setOtpVerified(true); // allow submission
  };

  const confirmOTP = async () => {
    try {
      setMessage('');
      if (!otp) return setMessage('Enter OTP');
      await verifyOTP(form.phone, otp);
      setOtpVerified(true);
      setMessage('Phone verified');
    } catch (e) {
      setMessage(e.message);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!otpVerified) {
      setMessage('Please verify phone first');
      return;
    }
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        username: form.username,
        // Email omitted in UI; backend requires one, so generate a placeholder based on phone.
        email: `${(form.phone.replace(/[^0-9]/g, '').slice(-10)) || 'user'}@user.local`,
        password: form.password,
        age: form.age ? Number(form.age) : undefined,
        gender: form.gender,
        phone: form.phone,
        // Flatten address for backend; backend model expects address object; we can adapt later
        // For now, send address pieces separately (backend could be extended to handle)
      };
      const data = await userSignup(payload);
      storeAuth(data);
      window.location.href = '/citizen';
    } catch (e) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="min-h-[80vh] flex items-start md:items-center justify-center px-3 py-6 md:px-4 md:py-0"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="w-full max-w-xl md:max-w-3xl p-5 md:p-6 space-y-5 md:space-y-6 shadow-sm md:shadow">
        <h1 className="text-xl md:text-2xl font-semibold tracking-tight">Create Your Account</h1>
        <form onSubmit={submit} className="flex flex-col gap-3 md:gap-4">
          <Input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required className="text-sm md:text-base" />
          <Input name="username" placeholder="Username" value={form.username} onChange={handleChange} required className="text-sm md:text-base" />
          <div className="flex gap-2 w-full items-center flex-nowrap">
            <Input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required className="flex-1" disabled={otpSent} />
            {!otpSent && (
              <Button type="button" onClick={requestOTP} variant="outline" className="shrink-0">Get OTP</Button>
            )}
          </div>
          {otpSent && (
            <p className="text-xs md:text-sm text-blue-600">Prototype mode: phone verification skipped.</p>
          )}
          <Input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required className="text-sm md:text-base" />
          <div className="grid grid-cols-2 md:flex md:gap-2 w-full">
            <Input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} className="col-span-2 md:col-span-1 md:w-1/3 text-sm md:text-base" />
            <div className="relative col-span-2 md:w-2/3">
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="w-full border rounded-md bg-white px-3 py-2 pr-9 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                aria-label="Gender"
              >
                <option value="prefer_not_to_say">Prefer not to say</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              <svg
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500"
                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"
                aria-hidden="true"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.168l3.71-2.938a.75.75 0 111.04 1.08l-4.24 3.36a.75.75 0 01-.96 0l-4.24-3.36a.75.75 0 01.02-1.08z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <Button type="button" variant="outline" onClick={handleLocation} className="w-full text-sm md:text-base">Use My Location & Pick on Map</Button>
          {geocoding && <p className="text-xs text-gray-500">Fetching address…</p>}
          {geoError && <p className="text-xs text-red-600">{geoError}</p>}
          {form.lat && form.lng && (
            <p className="text-xs text-gray-600">Lat: {form.lat.toFixed(4)} Lng: {form.lng.toFixed(4)}</p>
          )}
          <div className="grid grid-cols-2 gap-2 md:flex md:flex-wrap">
            <Input name="addressLine" placeholder="Address Line" value={form.addressLine} onChange={handleChange} className="col-span-2 md:flex-1 min-w-[140px] text-sm md:text-base" />
            <Input name="city" placeholder="City" value={form.city} onChange={handleChange} className="col-span-1 md:flex-1 min-w-[110px] text-sm md:text-base" />
            <Input name="state" placeholder="State" value={form.state} onChange={handleChange} className="col-span-1 md:flex-1 min-w-[110px] text-sm md:text-base" />
            <Input name="zip" placeholder="Zip / Postal" value={form.zip} onChange={handleChange} className="col-span-2 md:flex-1 min-w-[110px] text-sm md:text-base" />
          </div>
          {message && <p className={`text-sm ${message.toLowerCase().includes('success') || message.toLowerCase().includes('verified') ? 'text-green-600' : 'text-red-600'}`}>{message}</p>}
          <Button type="submit" className="w-full text-sm md:text-base" disabled={loading || !otpVerified}>{loading ? 'Creating...' : 'Create Account'}</Button>
        </form>
      </Card>
      {showMap && (
        <LocationPickerModal
          center={pickerCenter}
          zoom={pickerZoom}
          formLocation={{ lat: form.lat, lng: form.lng }}
          onClose={() => setShowMap(false)}
          onConfirm={(lat, lng) => {
            setForm(prev => ({ ...prev, lat, lng }));
            setShowMap(false);
          }}
        />
      )}
    </motion.div>
  );
}

function LocationPickerModal({ center, zoom = 15, formLocation, onClose, onConfirm }) {
  const icon = L.divIcon({
    className: '',
    html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="34" height="46" fill="#2563eb"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zM12 11.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/></svg>`,
    iconSize: [34, 46],
    iconAnchor: [17, 46]
  });
  function Clicker({ setLatLng }) {
    useMapEvents({ click(e) { setLatLng([e.latlng.lat, e.latlng.lng]); } });
    return null;
  }
  const [latLng, setLatLng] = useState(formLocation?.lat && formLocation?.lng ? [formLocation.lat, formLocation.lng] : center);
  useEffect(() => { setLatLng(formLocation?.lat && formLocation?.lng ? [formLocation.lat, formLocation.lng] : center); }, [center?.[0], center?.[1]]);
  useEffect(() => { const prev = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = prev; }; }, []);
  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h3 className="font-semibold">Pick Location</h3>
          <button className="text-sm px-3 py-1 rounded-md border" onClick={onClose}>Close</button>
        </div>
        <div className="h-[60vh] w-full">
          <MapContainer center={latLng} zoom={zoom} style={{ height: '100%', width: '100%' }} scrollWheelZoom>
            <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
            <Clicker setLatLng={setLatLng} />
            <Marker position={latLng} draggable eventHandlers={{ dragend: (e) => setLatLng([e.target.getLatLng().lat, e.target.getLatLng().lng]) }} icon={icon} />
          </MapContainer>
        </div>
        <div className="flex items-center justify-end gap-2 px-4 py-3 border-t bg-gray-50">
          <button className="px-4 py-2 rounded-md border" onClick={onClose}>Cancel</button>
          <button className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700" onClick={() => onConfirm(latLng[0], latLng[1])}>Use This Location</button>
        </div>
      </div>
    </div>
  );
}