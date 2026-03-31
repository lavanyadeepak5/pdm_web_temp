import type { DecodedSessionState } from '../types';

/**
 * Parses the URL-encoded session state from login response
 * Handles the complex encoded format: o%3Avalue%3Ds%253Akey...
 * 
 * @param encodedSessionState - The encoded session state string from API response
 * @returns Decoded and parsed session state object
 */
export const parseSessionState = (encodedSessionState: string | null): DecodedSessionState => {
  if (!encodedSessionState) {
    return {};
  }

  try {
    // First decode the URL encoding
    const decodedString = decodeURIComponent(encodedSessionState);
    
    // Parse the serialized state format
    // This is a simplified parser for the custom serialization format
    const sessionState: DecodedSessionState = {};
    
    // Split by the record separator pattern
    const records = decodedString.split(/o%3A(?=\w+%3D)/);
    
    records.forEach((record) => {
      if (!record) return;
      
      try {
        // Extract key-value pairs
        const keyMatch = record.match(/(\w+)%3D/);
        if (keyMatch) {
          const key = keyMatch[1];
          sessionState[key] = decodedString;
        }
      } catch (e) {
        console.warn('Failed to parse session state record:', record);
      }
    });

    return sessionState;
  } catch (error) {
    console.error('Error parsing session state:', error);
    return {};
  }
};

/**
 * Stores session state and user data in localStorage
 * 
 * @param key - The key to store under
 * @param value - The value to store
 */
export const setSessionStorage = (key: string, value: any): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

/**
 * Retrieves session state and user data from localStorage
 * 
 * @param key - The key to retrieve
 * @returns The parsed value or null if not found
 */
export const getSessionStorage = (key: string): any => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return null;
  }
};

/**
 * Clears session storage
 */
export const clearSessionStorage = (): void => {
  try {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('companyId');
    localStorage.removeItem('sessionState');
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};

/**
 * Gets the current company ID from storage
 */
export const getStoredCompanyId = (): string | null => {
  return getSessionStorage('companyId');
};

/**
 * Sets the company ID in storage
 */
export const setStoredCompanyId = (companyId: string): void => {
  setSessionStorage('companyId', companyId);
};

/**
 * Gets stored authentication token
 */
export const getStoredToken = (): string | null => {
  return getSessionStorage('token');
};

/**
 * Sets authentication token in storage
 */
export const setStoredToken = (token: string): void => {
  setSessionStorage('token', token);
};

/**
 * Gets stored user information
 */
export const getStoredUser = (): any => {
  return getSessionStorage('user');
};

/**
 * Sets user information in storage
 */
export const setStoredUser = (user: any): void => {
  setSessionStorage('user', user);
};
