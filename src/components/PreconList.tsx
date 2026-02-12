import React from 'react';
import { Precon } from '../types';
import './PreconList.css';

interface PreconListProps {
  precons: Precon[];
  onSelect: (precon: Precon) => void;
}

const PreconList: React.FC<PreconListProps> = ({ precons, onSelect }) => {
  if (precons.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📦</div>
        <h3>No Precons Yet</h3>
        <p>Add your first precon to start tracking upgrades!</p>
      </div>
    );
  }

  const getProgressPercentage = (precon: Precon) => {
    const total = precon.plannedUpgrades.length + precon.completedUpgrades.length;
    if (total === 0) return 0;
    return Math.round((precon.completedUpgrades.length / total) * 100);
  };

  const getBudgetPercentage = (precon: Precon) => {
    if (precon.totalBudget === 0) return 0;
    return Math.min(100, Math.round((precon.spentBudget / precon.totalBudget) * 100));
  };

  const getColorEmojis = (colors: string[]) => {
    const colorMap: { [key: string]: string } = {
      W: '☀️',
      U: '💧',
      B: '💀',
      R: '🔥',
      G: '🌲'
    };
    return colors.map(c => colorMap[c] || '').join('');
  };

  return (
    <div className="precon-grid">
      {precons.map(precon => (
        <div 
          key={precon.id}
          className="precon-card"
          onClick={() => onSelect(precon)}
        >
          <div className="precon-card-header">
            <h3 className="precon-name">{precon.name}</h3>
            <div className="precon-colors">
              {getColorEmojis(precon.colors)}
            </div>
          </div>
          
          <div className="precon-commander">
            Commander: <span>{precon.commander}</span>
          </div>

          <div className="precon-stats">
            <div className="stat">
              <div className="stat-label">Upgrades</div>
              <div className="stat-value">
                {precon.completedUpgrades.length} / {precon.completedUpgrades.length + precon.plannedUpgrades.length}
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${getProgressPercentage(precon)}%` }}
                ></div>
              </div>
            </div>

            <div className="stat">
              <div className="stat-label">Budget</div>
              <div className="stat-value">
                {precon.spentBudget.toFixed(0)} kr / {precon.totalBudget.toFixed(0)} kr
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill budget"
                  style={{ width: `${getBudgetPercentage(precon)}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="precon-footer">
            <span className="purchase-date">
              Added {new Date(precon.purchaseDate).toLocaleDateString('da-DK')}
            </span>
            <span className="planned-count">
              {precon.plannedUpgrades.length} planned
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PreconList;
