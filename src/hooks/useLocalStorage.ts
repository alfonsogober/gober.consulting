import { useState, useEffect } from 'react';

export const useLocalStorage = (key?: string, initialValue?: any) => {
  const [storedValue, setStoredValue] = useState(initialValue);

  const setValue = (value: any) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key || 'default', JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  };

  const getValue = (key: string) => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : undefined;
    } catch (error) {
      console.log(error);
      return undefined;
    }
  };

  const setItem = (key: string, value: any) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  };

  const getItem = (key: string) => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : undefined;
    } catch (error) {
      console.log(error);
      return undefined;
    }
  };

  useEffect(() => {
    if (key) {
      try {
        const item = window.localStorage.getItem(key);
        if (item) {
          setStoredValue(JSON.parse(item));
        }
      } catch (error) {
        console.log(error);
      }
    }
  }, [key]);

  return [storedValue, setValue, { getItem, setItem, getValue }];
};
