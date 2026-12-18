import { getOpportunityList } from '../utils/validation';

export function getCareerApiUrl() {
  return import.meta.env.VITE_CAREERS_API_URL || '';
}

export async function fetchCareersFromSheet(customUrl) {
  const apiUrl = customUrl || getCareerApiUrl();

  if (!apiUrl) {
    throw new Error('Google Sheets API URL is not configured. Add VITE_CAREERS_API_URL to your .env file.');
  }

  const response = await fetch(apiUrl, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('We could not load the current opportunities.');
  }

  const payload = await response.json();

  let rows = [];
  if (Array.isArray(payload)) {
    rows = payload;
  } else if (Array.isArray(payload.data)) {
    rows = payload.data;
  } else if (Array.isArray(payload.records)) {
    rows = payload.records;
  } else if (Array.isArray(payload.opportunities)) {
    rows = payload.opportunities;
  } else if (payload && typeof payload === 'object') {
    const probablyRows = Object.values(payload).find(Array.isArray);
    if (probablyRows) {
      rows = probablyRows;
    }
  }

  if (!rows.length) {
    return [];
  }

  return getOpportunityList(rows);
}
