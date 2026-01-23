import { useEffect } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

/**
 * Free basemap from CARTO (no token required).
 */
const STYLE = {
  version: 8,
  sources: {
    carto: {
      type: "raster",
      tiles: [
        "https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        "https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        "https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        "https://d.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      ],
      tileSize: 256,
      attribution: "© OpenStreetMap contributors © CARTO"
    }
  },
  layers: [{ id: "base", type: "raster", source: "carto" }]
};

export default function MenaMap({ mapRef }) {
  useEffect(() => {
    const map = new maplibregl.Map({
      container: "mena-map",
      style: STYLE,
      center: [38, 28],
      zoom: 3.2,
      minZoom: 2.3,
      maxZoom: 10,
      pitchWithRotate: false,
      dragRotate: false
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");

    mapRef.current = map;
    return () => map.remove();
  }, [mapRef]);

  return <div id="mena-map" className="h-full w-full" />;
}

/**
 * Markers:
 * - risk = fill color (muted tones)
 * - tier = ring opacity/strength
 */
export function addMarkers(map, items, { selectedId, onSelect }) {
  if (!map) return;

  if (!map.__markers) map.__markers = [];
  map.__markers.forEach(m => m.remove());
  map.__markers = [];

  items.forEach(item => {
    const el = document.createElement("button");
    el.type = "button";
    el.style.all = "unset";
    el.style.cursor = "pointer";

    const ring = tierRing(item.tier);
    const fill = riskFill(item.risk);
    const size = item.id === selectedId ? 26 : 20;

    el.innerHTML = `
      <div style="
        width:${size}px;height:${size}px;border-radius:9999px;
        background:${fill};
        border:2.5px solid ${ring};
        box-shadow: 0 0 0 3px rgba(18,10,7,0.55), 0 10px 18px rgba(0,0,0,0.45);
        transition: all 0.2s ease;
      "></div>
    `;

    el.addEventListener("click", () => onSelect?.(item.id));

    const marker = new maplibregl.Marker({ element: el, anchor: "center" })
      .setLngLat([item.lng, item.lat])
      .addTo(map);

    map.__markers.push(marker);
  });
}

export function flyToItem(map, item) {
  if (!map || !item) return;
  map.flyTo({
    center: [item.lng, item.lat],
    zoom: Math.max(map.getZoom(), 5),
    speed: 1.2,
    curve: 1.4
  });
}

// Muted risk colors matching the style
function riskFill(risk) {
  switch (risk) {
    case "Severe": return "rgba(107,44,44,0.95)";   // Muted deep red
    case "High": return "rgba(139,90,43,0.95)";     // Muted burnt orange
    case "Medium": return "rgba(139,115,85,0.95)";  // Muted tan/amber
    case "Low": return "rgba(61,90,74,0.95)";       // Muted forest green
    default: return "rgba(139,115,85,0.80)";
  }
}

function tierRing(tier) {
  switch (tier) {
    case "T1": return "rgba(199,163,106,0.95)";
    case "T2": return "rgba(199,163,106,0.65)";
    case "T3": return "rgba(199,163,106,0.40)";
    default: return "rgba(199,163,106,0.55)";
  }
}
