<template>
  <div ref="mapContainer" class="leaflet-wrapper">
    <div ref="mapEl" class="leaflet-map"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const mapEl = ref<HTMLDivElement>()
const actions = ref<Record<string, () => void>>({})

defineExpose({
  zoomIn:  () => actions.value.zoomIn?.(),
  zoomOut: () => actions.value.zoomOut?.(),
  drawPolyline:  () => actions.value.drawPolyline?.(),
  drawPolygon:   () => actions.value.drawPolygon?.(),
  drawRectangle: () => actions.value.drawRectangle?.(),
  drawCircle:    () => actions.value.drawCircle?.(),
  drawMarker:    () => actions.value.drawMarker?.(),
  editLayers:    () => actions.value.editLayers?.(),
  deleteLayers:  () => actions.value.deleteLayers?.(),
})

onMounted(async () => {
  if (!mapEl.value) return

  const L = (await import('leaflet')).default
  await import('leaflet/dist/leaflet.css')
  await import('leaflet-draw')
  await import('leaflet-draw/dist/leaflet.draw.css')

  await new Promise((r) => setTimeout(r, 50))

  const map = L.map(mapEl.value, {
    center: [40.4168, -3.7038],
    zoom: 12,
    minZoom: 1,
  })

  L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19,
    },
  ).addTo(map)

  const drawnItems = new L.FeatureGroup()
  map.addLayer(drawnItems)

  // Drawing options shared by all shapes
  const shapeOptions = { color: '#409EFF', weight: 3 }
  const markerIcon = new L.Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  })

  // Expose actions
  actions.value = {
    zoomIn:  () => map.zoomIn(),
    zoomOut: () => map.zoomOut(),
    drawPolyline:  () => new (L.Draw as any).Polyline(map, { shapeOptions }).enable(),
    drawPolygon:   () => new (L.Draw as any).Polygon(map, {
      allowIntersection: false,
      drawError: { color: '#e6a23c', timeout: 1000 },
      shapeOptions,
    }).enable(),
    drawRectangle: () => new (L.Draw as any).Rectangle(map, { shapeOptions }).enable(),
    drawCircle:    () => new (L.Draw as any).Circle(map, { shapeOptions }).enable(),
    drawMarker:    () => new (L.Draw as any).Marker(map, { icon: markerIcon }).enable(),
    editLayers:    () => new (L.EditToolbar as any).Edit(map, { featureGroup: drawnItems }).enable(),
    deleteLayers:  () => new (L.EditToolbar as any).Delete(map, { featureGroup: drawnItems }).enable(),
  }

  map.on((L as any).Draw.Event.CREATED, (e: any) => {
    drawnItems.addLayer(e.layer)
  })

  // Sample markers around Madrid
  const markers = [
    { lat: 40.45, lng: -3.68, value: 2, color: '#67c23a' },
    { lat: 40.38, lng: -3.72, value: 63, color: '#e6a23c' },
    { lat: 40.42, lng: -3.65, value: 5, color: '#67c23a' },
    { lat: 40.35, lng: -3.75, value: 38, color: '#e6a23c' },
    { lat: 40.48, lng: -3.78, value: 5, color: '#67c23a' },
  ]

  markers.forEach((m) => {
    const icon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="width:28px;height:28px;border-radius:50%;background:${m.color};color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;box-shadow:0 2px 4px rgba(0,0,0,0.3);">${m.value}</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    })
    L.marker([m.lat, m.lng], { icon }).addTo(map)
  })

  const pinIcon = L.divIcon({
    className: 'custom-pin',
    html: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
  })

  L.marker([40.41, -3.7], { icon: pinIcon }).addTo(map)
  L.marker([40.43, -3.69], { icon: pinIcon }).addTo(map)

  requestAnimationFrame(() => map.invalidateSize())
  setTimeout(() => map.invalidateSize(), 200)
})
</script>

<style scoped>
.leaflet-wrapper {
  width: 100%;
  height: 100%;
  min-height: 300px;
}

.leaflet-map {
  width: 100%;
  height: 100%;
  min-height: 300px;
  z-index: 1;
}

/* Hide default Leaflet.draw toolbar - we use custom Element Plus buttons */
.leaflet-map :deep(.leaflet-draw-toolbar) {
  display: none !important;
}

.leaflet-map :deep(.leaflet-draw-actions) {
  display: none !important;
}
</style>
