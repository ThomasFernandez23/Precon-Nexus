import React from 'react';
import { PlannedUpgrade } from '../types';
import { formatPrice } from '../utils/scryfall';
import './UpgradeCard.css';

interface UpgradeCardProps {
  upgrade: PlannedUpgrade;
  onComplete: () => void;
  onDelete: () => void;
}

const UpgradeCard: React.FC<UpgradeCardProps> = ({ upgrade, onComplete, onDelete }) => {
  const getPriorityColor = (priority: number) => {
    const colors = ['', '#555', '#777', '#00ff88', '#ffaa00', '#ff0055'];
    return colors[priority];
  };

  const getPriorityStars = (priority: number) => {
    return '★'.repeat(priority) + '☆'.repeat(5 - priority);
  };

  return (
    <div className="upgrade-card" style={{ borderLeftColor: getPriorityColor(upgrade.priority) }}>
      <div className="upgrade-header">
        <div className="priority-indicator">
          <span className="priority-stars">{getPriorityStars(upgrade.priority)}</span>
        </div>
        <div className="upgrade-actions">
          <button className="btn-icon" onClick={onComplete} title="Mark as completed">
            ✓
          </button>
          <button className="btn-icon delete" onClick={onDelete} title="Delete">
            ✕
          </button>
        </div>
      </div>

      <div className="upgrade-cards">
        <div className="upgrade-card-item">
          <img src={upgrade.oldCard.image_uri} alt={upgrade.oldCard.name} />
          <div className="card-details">
            <div className="card-name">{upgrade.oldCard.name}</div>
            <div className="card-type">{upgrade.oldCard.type_line}</div>
          </div>
        </div>

        <div className="upgrade-arrow">
          <div className="arrow-circle">→</div>
        </div>

        <div className="upgrade-card-item new">
          <img src={upgrade.newCard.image_uri} alt={upgrade.newCard.name} />
          <div className="card-details">
            <div className="card-name">{upgrade.newCard.name}</div>
            <div className="card-type">{upgrade.newCard.type_line}</div>
            {upgrade.estimatedPrice && upgrade.estimatedPrice > 0 && (
              <div className="card-price">{formatPrice(upgrade.estimatedPrice)}</div>
            )}
          </div>
        </div>
      </div>

      {upgrade.notes && (
        <div className="upgrade-notes">
          <strong>Note:</strong> {upgrade.notes}
        </div>
      )}
    </div>
  );
};

export default UpgradeCard;
