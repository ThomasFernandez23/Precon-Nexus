export interface Card {
  id: string;
  name: string;
  image_uri?: string;
  scryfall_uri?: string;
  prices?: {
    eur?: string;
    usd?: string;
  };
  mana_cost?: string;
  type_line?: string;
}

export interface UpgradeSwap {
  id: string;
  oldCard: Card;
  newCard: Card;
  date: string;
  price?: number;
  notes?: string;
}

export interface PlannedUpgrade {
  id: string;
  oldCard: Card;
  newCard: Card;
  priority: 1 | 2 | 3 | 4 | 5;
  estimatedPrice?: number;
  notes?: string;
}

export interface Precon {
  id: string;
  name: string;
  commander: string;
  colors: string[];
  purchaseDate: string;
  totalBudget: number;
  spentBudget: number;
  completedUpgrades: UpgradeSwap[];
  plannedUpgrades: PlannedUpgrade[];
  decklist: Card[]; // All 100 cards in the deck
  sideboard: Card[]; // Removed cards go here
  notes?: string;
  imageUrl?: string;
}

export interface ScryfallCard {
  id: string;
  name: string;
  image_uris?: {
    small: string;
    normal: string;
    large: string;
  };
  card_faces?: Array<{
    image_uris?: {
      small: string;
      normal: string;
      large: string;
    };
  }>;
  scryfall_uri: string;
  prices: {
    eur?: string;
    usd?: string;
  };
  mana_cost?: string;
  type_line: string;
}
