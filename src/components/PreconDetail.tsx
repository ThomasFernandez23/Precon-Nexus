import React, { useState } from 'react';
import { Precon, PlannedUpgrade, UpgradeSwap } from '../types';
import CardSearch from './CardSearch';
import UpgradeCard from './UpgradeCard';
import DecklistView from './DecklistView';
import { formatPrice } from '../utils/scryfall';
import './PreconDetail.css';

interface PreconDetailProps {
  precon: Precon;
  onUpdate: (precon: Precon) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
}

const PreconDetail: React.FC<PreconDetailProps> = ({ 
  precon, 
  onUpdate, 
  onDelete,
  onBack 
}) => {
  const [activeTab, setActiveTab] = useState<'completed' | 'planned' | 'decklist' | 'notes'>('planned');
  const [showAddUpgrade, setShowAddUpgrade] = useState(false);

  const handleAddPlannedUpgrade = (upgrade: PlannedUpgrade) => {
    const updated = {
      ...precon,
      plannedUpgrades: [...precon.plannedUpgrades, upgrade]
    };
    onUpdate(updated);
    setShowAddUpgrade(false);
  };

  const handleCompleteUpgrade = (upgradeId: string) => {
    const upgrade = precon.plannedUpgrades.find(u => u.id === upgradeId);
    if (!upgrade) return;

    const swap: UpgradeSwap = {
      id: Date.now().toString(),
      oldCard: upgrade.oldCard,
      newCard: upgrade.newCard,
      date: new Date().toISOString(),
      price: upgrade.estimatedPrice,
      notes: upgrade.notes
    };

    // Update decklist: remove old card, add new card
    const updatedDecklist = precon.decklist.filter(card => card.id !== upgrade.oldCard.id);
    updatedDecklist.push(upgrade.newCard);

    // Add old card to sideboard
    const updatedSideboard = [...precon.sideboard, upgrade.oldCard];

    const updated = {
      ...precon,
      plannedUpgrades: precon.plannedUpgrades.filter(u => u.id !== upgradeId),
      completedUpgrades: [...precon.completedUpgrades, swap],
      spentBudget: precon.spentBudget + (upgrade.estimatedPrice || 0),
      decklist: updatedDecklist,
      sideboard: updatedSideboard
    };
    
    onUpdate(updated);
  };

  const handleDeletePlanned = (upgradeId: string) => {
    const updated = {
      ...precon,
      plannedUpgrades: precon.plannedUpgrades.filter(u => u.id !== upgradeId)
    };
    onUpdate(updated);
  };

  const handleDeleteCompleted = (upgradeId: string) => {
    const swap = precon.completedUpgrades.find(u => u.id === upgradeId);
    if (!swap) return;

    const updated = {
      ...precon,
      completedUpgrades: precon.completedUpgrades.filter(u => u.id !== upgradeId),
      spentBudget: precon.spentBudget - (swap.price || 0)
    };
    onUpdate(updated);
  };

  const handleUpdateNotes = (notes: string) => {
    onUpdate({ ...precon, notes });
  };

  const handleUpdateBudget = (newBudget: number) => {
    onUpdate({ ...precon, totalBudget: newBudget });
  };

  const handleMoveToSideboard = (cardId: string) => {
    const cardIndex = precon.decklist.findIndex(c => c.id === cardId);
    if (cardIndex === -1) return;

    const card = precon.decklist[cardIndex];
    const updatedDecklist = precon.decklist.filter((_, i) => i !== cardIndex);
    const updatedSideboard = [...precon.sideboard, card];

    onUpdate({
      ...precon,
      decklist: updatedDecklist,
      sideboard: updatedSideboard
    });
  };

  const handleMoveToDecklist = (cardId: string) => {
    const cardIndex = precon.sideboard.findIndex(c => c.id === cardId);
    if (cardIndex === -1) return;

    const card = precon.sideboard[cardIndex];
    const updatedSideboard = precon.sideboard.filter((_, i) => i !== cardIndex);
    const updatedDecklist = [...precon.decklist, card];

    onUpdate({
      ...precon,
      sideboard: updatedSideboard,
      decklist: updatedDecklist
    });
  };

  const handleRemoveCard = (cardId: string, fromSideboard: boolean) => {
    if (!window.confirm('Er du sikker på at du vil fjerne dette kort permanent?')) {
      return;
    }

    if (fromSideboard) {
      const updatedSideboard = precon.sideboard.filter(c => c.id !== cardId);
      onUpdate({ ...precon, sideboard: updatedSideboard });
    } else {
      const updatedDecklist = precon.decklist.filter(c => c.id !== cardId);
      onUpdate({ ...precon, decklist: updatedDecklist });
    }
  };

  const getBudgetRemaining = () => {
    return precon.totalBudget - precon.spentBudget;
  };

  const getTotalPlannedCost = () => {
    return precon.plannedUpgrades.reduce((sum, u) => sum + (u.estimatedPrice || 0), 0);
  };

  return (
    <div className="precon-detail">
      <div className="detail-header">
        <button className="btn-back" onClick={onBack}>← Back to List</button>
        <div className="header-info">
          <h2>{precon.name}</h2>
          <p className="commander-name">Commander: {precon.commander}</p>
        </div>
        <button 
          className="btn-danger"
          onClick={() => {
            if (window.confirm('Are you sure you want to delete this precon?')) {
              onDelete(precon.id);
            }
          }}
        >
          Delete
        </button>
      </div>

      <div className="budget-overview">
        <div className="budget-stat">
          <span className="label">Brugt</span>
          <span className="value">{precon.spentBudget.toFixed(2)} kr</span>
        </div>
        <div className="budget-stat">
          <span className="label">Tilbage</span>
          <span className="value remaining">{getBudgetRemaining().toFixed(2)} kr</span>
        </div>
        <div className="budget-stat">
          <span className="label">Total Budget</span>
          <input
            type="number"
            className="budget-input"
            value={precon.totalBudget}
            onChange={(e) => handleUpdateBudget(Number(e.target.value))}
            min="0"
          />
        </div>
        <div className="budget-stat">
          <span className="label">Planlagt Pris</span>
          <span className="value planned">{getTotalPlannedCost().toFixed(2)} kr</span>
        </div>
      </div>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'planned' ? 'active' : ''}`}
          onClick={() => setActiveTab('planned')}
        >
          Planned ({precon.plannedUpgrades.length})
        </button>
        <button 
          className={`tab ${activeTab === 'completed' ? 'active' : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          Completed ({precon.completedUpgrades.length})
        </button>
        <button 
          className={`tab ${activeTab === 'decklist' ? 'active' : ''}`}
          onClick={() => setActiveTab('decklist')}
        >
          Decklist ({precon.decklist.length})
        </button>
        <button 
          className={`tab ${activeTab === 'notes' ? 'active' : ''}`}
          onClick={() => setActiveTab('notes')}
        >
          Notes
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'planned' && (
          <div className="planned-upgrades">
            <div className="section-header">
              <h3>Planned Upgrades</h3>
              <button 
                className="btn-primary"
                onClick={() => setShowAddUpgrade(true)}
              >
                + Add Upgrade
              </button>
            </div>

            {showAddUpgrade && (
              <CardSearch
                onAdd={handleAddPlannedUpgrade}
                onCancel={() => setShowAddUpgrade(false)}
              />
            )}

            {precon.plannedUpgrades.length === 0 ? (
              <div className="empty-message">
                No planned upgrades yet. Click "Add Upgrade" to start!
              </div>
            ) : (
              <div className="upgrades-list">
                {precon.plannedUpgrades
                  .sort((a, b) => b.priority - a.priority)
                  .map(upgrade => (
                    <UpgradeCard
                      key={upgrade.id}
                      upgrade={upgrade}
                      onComplete={() => handleCompleteUpgrade(upgrade.id)}
                      onDelete={() => handleDeletePlanned(upgrade.id)}
                    />
                  ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'completed' && (
          <div className="completed-upgrades">
            <h3>Completed Upgrades</h3>
            {precon.completedUpgrades.length === 0 ? (
              <div className="empty-message">
                No completed upgrades yet. Complete planned upgrades to see them here!
              </div>
            ) : (
              <div className="upgrades-list">
                {precon.completedUpgrades
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map(swap => (
                    <div key={swap.id} className="completed-swap">
                      <div className="swap-cards">
                        <div className="swap-card">
                          <img src={swap.oldCard.image_uri} alt={swap.oldCard.name} />
                          <div className="card-name">{swap.oldCard.name}</div>
                        </div>
                        <div className="swap-arrow">→</div>
                        <div className="swap-card">
                          <img src={swap.newCard.image_uri} alt={swap.newCard.name} />
                          <div className="card-name">{swap.newCard.name}</div>
                        </div>
                      </div>
                      <div className="swap-info">
                        <div className="swap-date">
                          {new Date(swap.date).toLocaleDateString('da-DK')}
                        </div>
                        {swap.price && swap.price > 0 && (
                          <div className="swap-price">{formatPrice(swap.price)}</div>
                        )}
                        {swap.notes && <div className="swap-notes">{swap.notes}</div>}
                        <button 
                          className="btn-small btn-danger"
                          onClick={() => handleDeleteCompleted(swap.id)}
                        >
                          Undo
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'decklist' && (
          <DecklistView 
            commander={precon.commander}
            decklist={precon.decklist}
            sideboard={precon.sideboard}
            onMoveToSideboard={handleMoveToSideboard}
            onMoveToDecklist={handleMoveToDecklist}
            onRemoveCard={handleRemoveCard}
          />
        )}

        {activeTab === 'notes' && (
          <div className="notes-section">
            <h3>Deck Notes</h3>
            <textarea
              className="notes-textarea"
              value={precon.notes || ''}
              onChange={(e) => handleUpdateNotes(e.target.value)}
              placeholder="Add notes about your deck strategy, what it needs, cards to avoid, etc..."
              rows={10}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default PreconDetail;
