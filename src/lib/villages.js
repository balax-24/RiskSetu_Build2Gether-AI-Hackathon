// Fixed demo village list, used consistently across the screening form,
// map, and seed data — per spec §8. Coordinates are real approximate
// locations around Chengalpattu district, Tamil Nadu.
export const VILLAGES = [
  { name: "Perumbakkam", lat: 12.8996, lng: 80.2209 },
  { name: "Thiruporur", lat: 12.7167, lng: 80.1667 },
  { name: "Kelambakkam", lat: 12.7925, lng: 80.2183 },
  { name: "Vandalur", lat: 12.8917, lng: 80.0806 },
  { name: "Guduvanchery", lat: 12.8433, lng: 80.0619 },
  { name: "Chengalpattu", lat: 12.6928, lng: 79.9764 },
];

export const VILLAGE_NAMES = VILLAGES.map((v) => v.name);
