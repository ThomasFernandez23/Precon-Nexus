import React, { useState } from 'react';
import { Precon, Card } from '../types';
import { searchCard } from '../utils/scryfall';
import './AddPrecon.css';

interface AddPreconProps {
  onAdd: (precon: Precon) => void;
  onCancel: () => void;
}

const AddPrecon: React.FC<AddPreconProps> = ({ onAdd, onCancel }) => {
  const [name, setName] = useState('');
  const [commander, setCommander] = useState('');
  const [colors, setColors] = useState<string[]>([]);
  const [totalBudget, setTotalBudget] = useState(500);
  const [decklistText, setDecklistText] = useState('');
  const [isLoadingDecklist, setIsLoadingDecklist] = useState(false);

  const colorOptions = [
    { value: 'W', label: 'White ☀️' },
    { value: 'U', label: 'Blue 💧' },
    { value: 'B', label: 'Black 💀' },
    { value: 'R', label: 'Red 🔥' },
    { value: 'G', label: 'Green 🌲' }
  ];

  const toggleColor = (color: string) => {
    if (colors.includes(color)) {
      setColors(colors.filter(c => c !== color));
    } else {
      setColors([...colors, color]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !commander) {
      alert('Please fill in precon name and commander');
      return;
    }

    setIsLoadingDecklist(true);
    let decklist: Card[] = [];

    // First, fetch the commander card
    const commanderCard = await searchCard(commander);
    if (commanderCard) {
      decklist.push(commanderCard);
    }

    // Parse decklist if provided
    if (decklistText.trim()) {
      const additionalCards = await parseDecklist(decklistText);
      decklist = [...decklist, ...additionalCards];
    }

    setIsLoadingDecklist(false);

    const newPrecon: Precon = {
      id: Date.now().toString(),
      name,
      commander,
      colors: colors.sort(),
      purchaseDate: new Date().toISOString(),
      totalBudget,
      spentBudget: 0,
      completedUpgrades: [],
      plannedUpgrades: [],
      decklist,
      sideboard: [],
      notes: ''
    };

    onAdd(newPrecon);
  };

  const parseDecklist = async (text: string): Promise<Card[]> => {
    const lines = text.split('\n').filter(line => line.trim());
    const cards: Card[] = [];
    
    for (const line of lines) {
      // Parse format: "1 Card Name" or just "Card Name"
      const match = line.match(/^(\d+)?\s*(.+)$/);
      if (match) {
        const count = parseInt(match[1] || '1');
        const cardName = match[2].trim();
        
        // Fetch card from Scryfall
        const card = await searchCard(cardName);
        if (card) {
          // Add card 'count' times
          for (let i = 0; i < count; i++) {
            cards.push(card);
          }
        }
      }
    }
    
    return cards;
  };

  return (
    <div className="add-precon">
      <div className="add-precon-header">
        <h2>Add New Precon</h2>
        <button className="btn-back" onClick={onCancel}>← Back</button>
      </div>

      <form onSubmit={handleSubmit} className="add-precon-form">
        <div className="form-group">
          <label>Precon Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Eldrazi Unbound"
            required
          />
        </div>

        <div className="form-group">
          <label>Commander</label>
          <input
            type="text"
            value={commander}
            onChange={(e) => setCommander(e.target.value)}
            placeholder="e.g., Zhulodok, Void Gorger"
            required
          />
        </div>

        <div className="form-group">
          <label>Colors</label>
          <div className="color-selector">
            {colorOptions.map(option => (
              <button
                key={option.value}
                type="button"
                className={`color-btn ${colors.includes(option.value) ? 'active' : ''}`}
                onClick={() => toggleColor(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Total Budget (kr)</label>
          <input
            type="number"
            value={totalBudget}
            onChange={(e) => setTotalBudget(Number(e.target.value))}
            min="0"
            step="50"
          />
          <small>Hvor meget du planlægger at bruge på upgrades (i DKK)</small>
        </div>

        <div className="form-group">
          <label>Decklist (Optional)</label>
          <textarea
            value={decklistText}
            onChange={(e) => setDecklistText(e.target.value)}
            placeholder="Paste your decklist here (one card per line)&#10;Example:&#10;1 Sol Ring&#10;1 Command Tower&#10;1 Lightning Greaves"
            rows={8}
            className="decklist-textarea"
          />
          <small>Format: "1 Card Name" or just "Card Name". This will fetch all cards from Scryfall (may take a minute).</small>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={isLoadingDecklist}>
            {isLoadingDecklist ? 'Loading Cards...' : 'Add Precon'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddPrecon;
