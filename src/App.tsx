import React, { useState, useEffect } from 'react';
import './App.css';
import PreconList from './components/PreconList';
import PreconDetail from './components/PreconDetail';
import AddPrecon from './components/AddPrecon';
import { Precon } from './types';

function App() {
  const [precons, setPrecons] = useState<Precon[]>([]);
  const [selectedPrecon, setSelectedPrecon] = useState<Precon | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // Load precons from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('mtg-precons');
    if (stored) {
      setPrecons(JSON.parse(stored));
    }
  }, []);

  // Save precons to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('mtg-precons', JSON.stringify(precons));
  }, [precons]);

  const addPrecon = (precon: Precon) => {
    setPrecons([...precons, precon]);
    setShowAddForm(false);
  };

  const updatePrecon = (updatedPrecon: Precon) => {
    setPrecons(precons.map(p => p.id === updatedPrecon.id ? updatedPrecon : p));
    setSelectedPrecon(updatedPrecon);
  };

  const deletePrecon = (id: string) => {
    setPrecons(precons.filter(p => p.id !== id));
    setSelectedPrecon(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">⚔️</span>
            PRECON NEXUS
            <span className="title-icon">⚔️</span>
          </h1>
          <p className="app-subtitle">Commander Upgrade Tracker</p>
        </div>
      </header>

      <main className="app-main">
        {!selectedPrecon && !showAddForm && (
          <div className="main-view">
            <div className="view-header">
              <h2>Your Precons</h2>
              <button 
                className="btn-primary"
                onClick={() => setShowAddForm(true)}
              >
                + Add Precon
              </button>
            </div>
            <PreconList 
              precons={precons}
              onSelect={setSelectedPrecon}
            />
          </div>
        )}

        {showAddForm && (
          <AddPrecon 
            onAdd={addPrecon}
            onCancel={() => setShowAddForm(false)}
          />
        )}

        {selectedPrecon && (
          <PreconDetail
            precon={selectedPrecon}
            onUpdate={updatePrecon}
            onDelete={deletePrecon}
            onBack={() => setSelectedPrecon(null)}
          />
        )}
      </main>

      <div className="background-grid"></div>
    </div>
  );
}

export default App;
