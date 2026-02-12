import React, { useState } from 'react';
import { Card, PlannedUpgrade } from '../types';
import { searchCard, getCardPrice, formatPrice } from '../utils/scryfall';
import './CardSearch.css';

interface CardSearchProps {
  onAdd: (upgrade: PlannedUpgrade) => void;
  onCancel: () => void;
}

const CardSearch: React.FC<CardSearchProps> = ({ onAdd, onCancel }) => {
  const [oldCardName, setOldCardName] = useState('');
  const [newCardName, setNewCardName] = useState('');
  const [oldCard, setOldCard] = useState<Card | null>(null);
  const [newCard, setNewCard] = useState<Card | null>(null);
  const [priority, setPriority] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState<'old' | 'new' | null>(null);

  const handleSearchOldCard = async () => {
    if (!oldCardName) return;
    setLoading('old');
    const card = await searchCard(oldCardName);
    setOldCard(card);
    setLoading(null);
  };

  const handleSearchNewCard = async () => {
    if (!newCardName) return;
    setLoading('new');
    const card = await searchCard(newCardName);
    setNewCard(card);
    setLoading(null);
  };

  const handleSubmit = () => {
    if (!oldCard || !newCard) {
      alert('Please search for both cards first');
      return;
    }

    const upgrade: PlannedUpgrade = {
      id: Date.now().toString(),
      oldCard,
      newCard,
      priority,
      estimatedPrice: getCardPrice(newCard),
      notes: notes.trim() || undefined
    };

    onAdd(upgrade);
  };

  const getPriorityLabel = (p: number) => {
    const labels = ['', 'Low', 'Medium-Low', 'Medium', 'Medium-High', 'High'];
    return labels[p];
  };

  return (
    <div className="card-search">
      <div className="search-header">
        <h3>Add Planned Upgrade</h3>
      </div>

      <div className="search-grid">
        <div className="search-column">
          <label>Current Card (to replace)</label>
          <div className="search-input-group">
            <input
              type="text"
              value={oldCardName}
              onChange={(e) => setOldCardName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearchOldCard()}
              placeholder="e.g., Sol Ring"
            />
            <button 
              onClick={handleSearchOldCard}
              disabled={loading === 'old'}
              className="btn-search"
            >
              {loading === 'old' ? '...' : 'Search'}
            </button>
          </div>
          {oldCard && (
            <div className="card-preview">
              <img src={oldCard.image_uri} alt={oldCard.name} />
              <div className="card-info">
                <div className="card-name">{oldCard.name}</div>
                <div className="card-type">{oldCard.type_line}</div>
              </div>
            </div>
          )}
        </div>

        <div className="arrow-divider">→</div>

        <div className="search-column">
          <label>New Card (upgrade)</label>
          <div className="search-input-group">
            <input
              type="text"
              value={newCardName}
              onChange={(e) => setNewCardName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearchNewCard()}
              placeholder="e.g., Mana Crypt"
            />
            <button 
              onClick={handleSearchNewCard}
              disabled={loading === 'new'}
              className="btn-search"
            >
              {loading === 'new' ? '...' : 'Search'}
            </button>
          </div>
          {newCard && (
            <div className="card-preview">
              <img src={newCard.image_uri} alt={newCard.name} />
              <div className="card-info">
                <div className="card-name">{newCard.name}</div>
                <div className="card-type">{newCard.type_line}</div>
                <div className="card-price">
                  {formatPrice(getCardPrice(newCard))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="upgrade-options">
        <div className="form-group">
          <label>Priority</label>
          <div className="priority-selector">
            {[1, 2, 3, 4, 5].map(p => (
              <button
                key={p}
                type="button"
                className={`priority-btn ${priority === p ? 'active' : ''}`}
                onClick={() => setPriority(p as 1 | 2 | 3 | 4 | 5)}
              >
                <span className="priority-number">{p}</span>
                <span className="priority-label">{getPriorityLabel(p)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Why this upgrade? What does it improve?"
            rows={3}
          />
        </div>
      </div>

      <div className="search-actions">
        <button className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button 
          className="btn-primary"
          onClick={handleSubmit}
          disabled={!oldCard || !newCard}
        >
          Add to Planned
        </button>
      </div>
    </div>
  );
};

export default CardSearch;
