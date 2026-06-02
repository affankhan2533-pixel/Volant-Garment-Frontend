'use client';
import { useEffect, useRef, useState } from 'react';
import { MapPin, Loader } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

/**
 * Interactive address map using Leaflet + OpenStreetMap
 * User clicks on map → reverse geocodes → fills address fields
 */
export default function AddressMap({ onLocationSelect }) {
  const mapRef      = useRef(null);
  const leafletRef  = useRef(null);
  const markerRef   = useRef(null);
  const [loading, setLoading]   = useState(false);
  const [selected, setSelected] = useState(null);
  const [status, setStatus]     = useState('Click anywhere on the map to set your location');

  useEffect(() => {
    // Dynamically import Leaflet (SSR-safe)
    let map;
    import('leaflet').then((L) => {
      if (leafletRef.current) return; // already initialized

      // Fix default marker icons
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      map = L.map(mapRef.current, {
        center: [20.5937, 78.9629], // India center
        zoom: 5,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);

      // Custom gold marker
      const goldIcon = L.divIcon({
        html: `<div style="width:28px;height:28px;background:#C8A96B;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid #080808;box-shadow:0 2px 8px rgba(0,0,0,0.4)"></div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 28],
        className: '',
      });

      map.on('click', async (e) => {
        const { lat, lng } = e.latlng;
        setLoading(true);
        setStatus('Fetching address…');

        // Place/move marker
        if (markerRef.current) {
          markerRef.current.setLatLng([lat, lng]);
        } else {
          markerRef.current = L.marker([lat, lng], { icon: goldIcon }).addTo(map);
        }

        // Reverse geocode with Nominatim (free, no API key)
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`,
            { headers: { 'Accept-Language': 'en' } }
          );
          const data = await res.json();
          const addr = data.address || {};

          const result = {
            addressLine1: [addr.house_number, addr.road, addr.neighbourhood].filter(Boolean).join(', ') || data.display_name?.split(',')[0] || '',
            addressLine2: [addr.suburb, addr.quarter].filter(Boolean).join(', '),
            city:         addr.city || addr.town || addr.village || addr.county || '',
            state:        addr.state || '',
            postalCode:   addr.postcode || '',
            country:      addr.country || 'India',
            lat, lng,
            displayName:  data.display_name,
          };

          setSelected(result);
          setStatus(`📍 ${data.display_name?.split(',').slice(0, 3).join(', ')}`);
          onLocationSelect?.(result);

          // Popup on marker
          markerRef.current
            .bindPopup(`<div style="font-family:sans-serif;font-size:12px;max-width:200px">${data.display_name?.split(',').slice(0, 3).join(', ')}</div>`)
            .openPopup();

        } catch {
          setStatus('Could not fetch address. Please fill manually.');
        } finally {
          setLoading(false);
        }
      });

      leafletRef.current = map;
    });

    return () => {
      if (leafletRef.current) {
        leafletRef.current.remove();
        leafletRef.current = null;
        markerRef.current  = null;
      }
    };
  }, []);

  const handleMyLocation = () => {
    if (!navigator.geolocation) { setStatus('Geolocation not supported'); return; }
    setLoading(true);
    setStatus('Getting your location…');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        if (leafletRef.current) {
          leafletRef.current.setView([lat, lng], 15);
          leafletRef.current.fire('click', { latlng: { lat, lng } });
        }
      },
      () => { setLoading(false); setStatus('Location access denied. Click on map manually.'); }
    );
  };

  return (
    <div style={{ border: '1px solid var(--border)', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ background: 'var(--bg-alt)', padding: '0.6rem 1rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MapPin size={13} style={{ color: '#C8A96B' }} />
          <span style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--fg-muted)', fontFamily: 'var(--font-body)' }}>
            Select Location on Map
          </span>
        </div>
        <button
          onClick={handleMyLocation}
          style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#C8A96B', background: 'transparent', border: '1px solid rgba(200,169,107,0.4)', padding: '3px 10px', cursor: 'pointer', fontFamily: 'var(--font-body)', display: 'flex', alignItems: 'center', gap: '4px' }}
        >
          {loading ? <Loader size={10} className="animate-spin" /> : <MapPin size={10} />}
          Use My Location
        </button>
      </div>

      {/* Map container */}
      <div ref={mapRef} style={{ height: '280px', width: '100%' }} />

      {/* Status bar */}
      <div style={{ background: 'var(--bg-alt)', padding: '0.5rem 1rem', borderTop: '1px solid var(--border)' }}>
        <p style={{ fontSize: '11px', color: selected ? '#C8A96B' : 'var(--fg-subtle)', fontFamily: 'var(--font-body)', lineHeight: 1.4 }}>
          {loading ? '⏳ Fetching address…' : status}
        </p>
      </div>
    </div>
  );
}
