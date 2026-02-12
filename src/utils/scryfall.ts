import { ScryfallCard, Card } from '../types';

const SCRYFALL_API = 'https://api.scryfall.com';

// Scryfall asks for a delay between requests
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const searchCard = async (cardName: string): Promise<Card | null> => {
  try {
    await delay(100); // Respect Scryfall's rate limit
    
    const response = await fetch(
      `${SCRYFALL_API}/cards/named?fuzzy=${encodeURIComponent(cardName)}`
    );
    
    if (!response.ok) {
      return null;
    }
    
    const data: ScryfallCard = await response.json();
    return convertToCard(data);
  } catch (error) {
    console.error('Error fetching card:', error);
    return null;
  }
};

export const searchCards = async (query: string): Promise<Card[]> => {
  try {
    await delay(100);
    
    const response = await fetch(
      `${SCRYFALL_API}/cards/search?q=${encodeURIComponent(query)}`
    );
    
    if (!response.ok) {
      return [];
    }
    
    const data = await response.json();
    return data.data.slice(0, 10).map(convertToCard);
  } catch (error) {
    console.error('Error searching cards:', error);
    return [];
  }
};

const convertToCard = (scryfallCard: ScryfallCard): Card => {
  const imageUri = scryfallCard.image_uris?.normal || 
                   scryfallCard.card_faces?.[0]?.image_uris?.normal;
  
  return {
    id: scryfallCard.id,
    name: scryfallCard.name,
    image_uri: imageUri,
    scryfall_uri: scryfallCard.scryfall_uri,
    prices: scryfallCard.prices,
    mana_cost: scryfallCard.mana_cost,
    type_line: scryfallCard.type_line
  };
};

const USD_TO_DKK = 7.4; // Current exchange rate

export const getCardPrice = (card: Card): number => {
  // Use TCGPlayer USD price and convert to DKK
  const priceStr = card.prices?.usd;
  const usdPrice = priceStr ? parseFloat(priceStr) : 0;
  return usdPrice * USD_TO_DKK;
};

export const formatPrice = (price: number): string => {
  if (!price || price === 0) return 'N/A';
  return `${price.toFixed(2)} kr`;
};
