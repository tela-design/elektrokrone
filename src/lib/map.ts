// openstreetmap statt google: kein api-key nötig.
// koordinaten von Klosterstraße 1, 78247 Hilzingen-Binningen (nominatim, OSM-knoten 5536119296)
export const LAT = 47.792629;
export const LON = 8.7235603;

// öffnet die route in openstreetmap
export const routeUrl = `https://www.openstreetmap.org/directions?to=${LAT}%2C${LON}`;
export const mapUrl = `https://www.openstreetmap.org/?mlat=${LAT}&mlon=${LON}#map=17/${LAT}/${LON}`;
