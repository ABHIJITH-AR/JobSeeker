// Saved job searches are stored in the browser (localStorage) so job seekers
// can jump back to a search without retyping filters. No account is required.
const STORAGE_KEY = 'jobseeker_saved_searches';
export const SAVED_SEARCH_EVENT = 'jobseeker:saved-searches-changed';
const MAX_SAVED_SEARCHES = 10;

function readStorage() {
  if (typeof window === 'undefined') return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) => item && typeof item.id === 'string' && typeof item.label === 'string' && typeof item.path === 'string'
    );
  } catch (err) {
    return [];
  }
}

function writeStorage(items) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, MAX_SAVED_SEARCHES)));
  } catch (err) {
    // Storage can be full or disabled; saving silently fails.
  }
  window.dispatchEvent(new Event(SAVED_SEARCH_EVENT));
}

export function getSavedSearches() {
  return readStorage();
}

export function isSearchSaved(path) {
  return readStorage().some((item) => item.path === path);
}

export function addSavedSearch({ path, label }) {
  const cleanPath = String(path || '').trim();
  if (!cleanPath) return readStorage();
  const item = {
    id: cleanPath,
    path: cleanPath,
    label: label || 'Saved search',
    savedAt: new Date().toISOString(),
  };
  const existing = readStorage().filter((search) => search.path !== cleanPath);
  writeStorage([item, ...existing]);
  return readStorage();
}

export function removeSavedSearch(path) {
  writeStorage(readStorage().filter((item) => item.path !== path));
  return readStorage();
}

export function clearSavedSearches() {
  writeStorage([]);
  return [];
}

const titleCase = (value) =>
  String(value)
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());

// Build a short human readable label such as
// "Software Developer • Kerala • Remote" from the applied filters.
export function describeSearch(filters = {}) {
  const parts = [];
  if (filters.q) parts.push(`"${filters.q}"`);
  if (filters.category) parts.push(filters.category);
  if (filters.sector) parts.push(filters.sector === 'government' ? 'Government' : 'Private');
  if (filters.city) parts.push(filters.city);
  else if (filters.district) parts.push(filters.district);
  else if (filters.state) parts.push(filters.state);
  if (filters.remote) parts.push('Remote');
  if (filters.jobType) parts.push(filters.jobType);
  if (filters.workMode && filters.workMode !== 'Work From Home') parts.push(filters.workMode);
  if (filters.qualification) parts.push(filters.qualification);
  if (filters.experience) parts.push(filters.experience);
  if (filters.minSalary) parts.push(`₹${Number(filters.minSalary).toLocaleString('en-IN')}+`);
  if (filters.deadlineWithinDays) parts.push(`Closes in ${filters.deadlineWithinDays}d`);
  if (filters.sort && filters.sort !== 'latest') parts.push(titleCase(filters.sort));

  if (!parts.length) return 'All jobs';
  return parts.slice(0, 4).join(' • ');
}

export default {
  getSavedSearches,
  isSearchSaved,
  addSavedSearch,
  removeSavedSearch,
  clearSavedSearches,
  describeSearch,
  SAVED_SEARCH_EVENT,
};
