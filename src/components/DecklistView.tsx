import React, { useState } from 'react';
import { Card } from '../types';
import './DecklistView.css';

interface DecklistViewProps {
  commander: string;
  decklist: Card[];
  sideboard: Card[];
  onMoveToSideboard: (cardId: string) => void;
  onMoveToDecklist: (cardId: string) => void;
  onRemoveCard: (cardId: string, fromSideboard: boolean) => void;
}

interface GroupedCard {
  card: Card;
  count: number;
}

const DecklistView: React.FC<DecklistViewProps> = ({ 
  commander, 
  decklist, 
  sideboard,
  onMoveToSideboard,
  onMoveToDecklist,
  onRemoveCard
}) => {
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    cardId: string;
    fromSideboard: boolean;
  } | null>(null);

  const handleContextMenu = (e: React.MouseEvent, cardId: string, fromSideboard: boolean) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      cardId,
      fromSideboard
    });
  };

  const handleCloseMenu = () => {
    setContextMenu(null);
  };

  const handleMoveToSideboard = () => {
    if (contextMenu) {
      onMoveToSideboard(contextMenu.cardId);
      handleCloseMenu();
    }
  };

  const handleMoveToDecklist = () => {
    if (contextMenu) {
      onMoveToDecklist(contextMenu.cardId);
      handleCloseMenu();
    }
  };

  const handleRemove = () => {
    if (contextMenu) {
      onRemoveCard(contextMenu.cardId, contextMenu.fromSideboard);
      handleCloseMenu();
    }
  };

  // Close menu on click anywhere
  React.useEffect(() => {
    if (contextMenu) {
      document.addEventListener('click', handleCloseMenu);
      return () => document.removeEventListener('click', handleCloseMenu);
    }
  }, [contextMenu]);
  
  const groupCardsByName = (cards: Card[]): GroupedCard[] => {
    const grouped = new Map<string, GroupedCard>();
    
    cards.forEach(card => {
      if (grouped.has(card.name)) {
        grouped.get(card.name)!.count++;
      } else {
        grouped.set(card.name, { card, count: 1 });
      }
    });
    
    return Array.from(grouped.values()).sort((a, b) => 
      a.card.name.localeCompare(b.card.name)
    );
  };

  const categorizeCards = (cards: Card[]) => {
    const categories = {
      commander: [] as GroupedCard[],
      creatures: [] as GroupedCard[],
      instants: [] as GroupedCard[],
      sorceries: [] as GroupedCard[],
      artifacts: [] as GroupedCard[],
      enchantments: [] as GroupedCard[],
      lands: [] as GroupedCard[],
      other: [] as GroupedCard[]
    };

    const grouped = groupCardsByName(cards);

    grouped.forEach(item => {
      const typeLine = item.card.type_line?.toLowerCase() || '';
      
      // Check if this is the commander
      if (item.card.name.toLowerCase() === commander.toLowerCase()) {
        categories.commander.push(item);
      } else if (typeLine.includes('creature')) {
        categories.creatures.push(item);
      } else if (typeLine.includes('instant')) {
        categories.instants.push(item);
      } else if (typeLine.includes('sorcery')) {
        categories.sorceries.push(item);
      } else if (typeLine.includes('artifact')) {
        categories.artifacts.push(item);
      } else if (typeLine.includes('enchantment')) {
        categories.enchantments.push(item);
      } else if (typeLine.includes('land')) {
        categories.lands.push(item);
      } else {
        categories.other.push(item);
      }
    });

    return categories;
  };

  const categories = categorizeCards(decklist);
  const sideboardGrouped = groupCardsByName(sideboard);

  const renderCardGroup = (group: GroupedCard, fromSideboard: boolean = false) => (
    <div 
      key={group.card.id} 
      className="decklist-card-item"
      onContextMenu={(e) => handleContextMenu(e, group.card.id, fromSideboard)}
    >
      <div className="card-image-container">
        <img src={group.card.image_uri} alt={group.card.name} />
        {group.count > 1 && (
          <div className="card-count-badge">{group.count}x</div>
        )}
      </div>
      <div className="card-name-small">{group.card.name}</div>
    </div>
  );

  const renderCategory = (title: string, cards: GroupedCard[], icon: string, fromSideboard: boolean = false) => {
    if (cards.length === 0) return null;

    const totalCards = cards.reduce((sum, item) => sum + item.count, 0);

    return (
      <div className="decklist-category">
        <div className="category-header">
          <span className="category-icon">{icon}</span>
          <h3 className="category-title">{title}</h3>
          <span className="category-count">({totalCards})</span>
        </div>
        <div className="category-cards">
          {cards.map(group => renderCardGroup(group, fromSideboard))}
        </div>
      </div>
    );
  };

  if (decklist.length === 0) {
    return (
      <div className="decklist-view">
        <div className="empty-message">
          No cards in decklist yet. Add cards when creating the precon.
        </div>
      </div>
    );
  }

  return (
    <div className="decklist-view">
      <div className="decklist-help">
        💡 <strong>Tip:</strong> Højreklik på et kort for at flytte det til sideboard eller fjerne det helt
      </div>

      {renderCategory('Commander', categories.commander, '👑')}
      {renderCategory('Creatures', categories.creatures, '🦁')}
      {renderCategory('Instants', categories.instants, '⚡')}
      {renderCategory('Sorceries', categories.sorceries, '🔮')}
      {renderCategory('Artifacts', categories.artifacts, '⚙️')}
      {renderCategory('Enchantments', categories.enchantments, '✨')}
      {renderCategory('Lands', categories.lands, '🏔️')}
      {categories.other.length > 0 && renderCategory('Other', categories.other, '📦')}

      {sideboardGrouped.length > 0 && (
        <div className="sideboard-section">
          <div className="category-header">
            <span className="category-icon">📤</span>
            <h3 className="category-title">Sideboard</h3>
            <span className="category-count">({sideboard.length})</span>
          </div>
          <div className="category-cards">
            {sideboardGrouped.map(group => renderCardGroup(group, true))}
          </div>
        </div>
      )}

      {contextMenu && (
        <div 
          className="context-menu"
          style={{ 
            position: 'fixed',
            left: `${contextMenu.x}px`,
            top: `${contextMenu.y}px`,
          }}
        >
          {!contextMenu.fromSideboard ? (
            <>
              <button 
                className="context-menu-item"
                onClick={handleMoveToSideboard}
              >
                📤 Flyt til Sideboard
              </button>
              <button 
                className="context-menu-item danger"
                onClick={handleRemove}
              >
                🗑️ Fjern helt
              </button>
            </>
          ) : (
            <>
              <button 
                className="context-menu-item"
                onClick={handleMoveToDecklist}
              >
                📥 Flyt til Deck
              </button>
              <button 
                className="context-menu-item danger"
                onClick={handleRemove}
              >
                🗑️ Fjern helt
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default DecklistView;
