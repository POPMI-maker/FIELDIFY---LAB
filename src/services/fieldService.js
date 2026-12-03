export const FIELDS_API_URL = 'https://69dc4e1d84f912a264038ab5.mockapi.io/api/v1/fields';

let cachedFields = null;

export async function fetchAllFields({ forceRefresh = false } = {}) {
  if (cachedFields && !forceRefresh) {
    return cachedFields;
  }

  const response = await fetch(FIELDS_API_URL);
  if (!response.ok) {
    throw new Error(`Unable to load sports fields (HTTP ${response.status}).`);
  }

  const rawData = await response.json();
  if (!Array.isArray(rawData)) {
    throw new Error('Unexpected response format received from FIELDIFY API.');
  }

  const normalized = rawData.map((entry) => ({
    id: String(entry.id),
    name: String(entry.name || 'Unnamed Court').trim(),
    location: String(entry.location || 'Unknown Location').trim(),
    price: Number(entry.price) || 0,
    rating: Number(entry.rating) || 0,
    sportType: String(entry.sportType || 'general').trim().toLowerCase(),
  }));

  cachedFields = normalized;
  return normalized;
}
