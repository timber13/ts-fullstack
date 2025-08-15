
import React, { createContext, useState, useEffect } from 'react';

export const ResultatsContext = createContext();

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const ResultatsProvider = ({ children }) => {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTables = async () => {
    try {
      const res = await fetch(`${API_URL}/api/tables`);
      const json = await res.json();
      setTables(json);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchTables(); }, []);

  const addTables = async (newTables) => {
    for(const t of newTables){
      await fetch(`${API_URL}/api/tables`, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(t)
      });
    }
    await fetchTables();
  };

  const removeTable = async (id) => {
    await fetch(`${API_URL}/api/tables/${id}`, { method:'DELETE' });
    await fetchTables();
  };

  const clearTables = async () => {
    await fetch(`${API_URL}/api/tables`, { method:'DELETE' });
    await fetchTables();
  };

  const resetTables = clearTables;

  return (
    <ResultatsContext.Provider value={{ tables, setTables, addTables, removeTable, clearTables, resetTables, loading }}>
      {children}
    </ResultatsContext.Provider>
  );
};
