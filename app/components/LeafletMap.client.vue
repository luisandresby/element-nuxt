<template>
  <div ref="mapRef" class="leaflet-map"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from "vue";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import "leaflet-draw";

const mapRef = ref<HTMLDivElement>();
const mapInstance = ref<L.Map | null>(null);

defineExpose({
  zoomIn: () => mapInstance.value?.zoomIn(),
  zoomOut: () => mapInstance.value?.zoomOut(),
  map: mapInstance,
});

onMounted(async () => {
  if (!mapRef.value) return;

  // Wait for flex layout to calculate container height
  await nextTick();

  const map = L.map(mapRef.value, {
    center: [40.4168, -3.7038],
    zoom: 12,
    minZoom: 1,
  });
  mapInstance.value = map;

  // Leaflet needs the container to have dimensions;
  // invalidateSize forces it to re-read after layout settles
  requestAnimationFrame(() => map.invalidateSize());
  setTimeout(() => map.invalidateSize(), 100);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: "abcd",
    maxZoom: 19,
  }).addTo(map);

  const drawnItems = new L.FeatureGroup();
  map.addLayer(drawnItems);

  const DrawControl = (L.Control as any).Draw;
  const drawControl = new DrawControl({
    draw: {
      polyline: {
        shapeOptions: { color: "#409EFF", weight: 3 },
      },
      polygon: {
        allowIntersection: false,
        drawError: { color: "#e6a23c", timeout: 1000 },
        shapeOptions: { color: "#409EFF" },
      },
      circle: {
        shapeOptions: { color: "#409EFF" },
      },
      rectangle: {
        shapeOptions: { color: "#409EFF" },
      },
      marker: {
        icon: new L.Icon({
          iconUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
          iconRetinaUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
          shadowUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          shadowSize: [41, 41],
        }),
      },
      circlemarker: false,
    },
    edit: {
      featureGroup: drawnItems,
      remove: true,
    },
  });
  map.addControl(drawControl);

  map.on((L as any).Draw.Event.CREATED, (e: any) => {
    drawnItems.addLayer(e.layer);
  });

  const markers = [
    { lat: 55, lng: 40, value: 2, color: "#67c23a" },
    { lat: 40, lng: -5, value: 63, color: "#e6a23c" },
    { lat: 40, lng: 25, value: 5, color: "#67c23a" },
    { lat: 0, lng: -20, value: 38, color: "#e6a23c" },
    { lat: -35, lng: -60, value: 5, color: "#67c23a" },
  ];

  markers.forEach((m) => {
    const icon = L.divIcon({
      className: "custom-marker",
      html: `<div style="width:28px;height:28px;border-radius:50%;background:${m.color};color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;box-shadow:0 2px 4px rgba(0,0,0,0.3);">${m.value}</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });
    L.marker([m.lat, m.lng], { icon }).addTo(map);
  });

  const pinIcon = L.divIcon({
    className: "custom-pin",
    html: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
  });

  L.marker([25, 10], { icon: pinIcon }).addTo(map);
  L.marker([20, 75], { icon: pinIcon }).addTo(map);
});
</script>

<style scoped>
.leaflet-map {
  width: 100%;
  height: 100%;
  z-index: 1;
}
</style>
