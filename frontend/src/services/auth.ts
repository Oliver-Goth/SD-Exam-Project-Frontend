export type Customer = {
  id?: number | string;
  name?: string;
  email?: string;
  // include other fields returned by backend if any
};

const STORAGE_KEY = 'customer';

export function setCustomer(customer: Customer) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customer));
  } catch (e) {
    console.error('Failed to save customer to localStorage', e);
  }
}

export function getCustomer(): Customer | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) as Customer : null;
  } catch (e) {
    console.error('Failed to read customer from localStorage', e);
    return null;
  }
}

export function clearCustomer() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to remove customer from localStorage', e);
  }
}

export function isAuthenticated(): boolean {
  const c = getCustomer();
  return !!(c && c.id);
}
