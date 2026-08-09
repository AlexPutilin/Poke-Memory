import { PAIR_COUNT } from './config.js';

let nextInstanceId = 0;

export function createDeck(pokemonCards) {
  const pairedCards = pokemonCards.flatMap(createPair);
  return shuffleCards(pairedCards);
}

function createPair(pokemon) {
  return [createCard(pokemon), createCard(pokemon)];
}

function createCard(pokemon) {
  nextInstanceId += 1;
  return { ...pokemon, instanceId: `${pokemon.id}-${nextInstanceId}`, isMatched: false };
}

function shuffleCards(cards) {
  const shuffledCards = [...cards];
  for (let index = shuffledCards.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledCards[index], shuffledCards[randomIndex]] = [shuffledCards[randomIndex], shuffledCards[index]];
  }
  return shuffledCards;
}

export function createGameState(generation, cards) {
  return { generation, cards, selectedCards: [], matchedPairs: 0, isLocked: false };
}

export function canRevealCard(state, cardId) {
  if (state.isLocked || state.selectedCards.length === 2) return false;
  const card = findCard(state, cardId);
  return Boolean(card) && !card.isMatched && !state.selectedCards.includes(cardId);
}

export function revealCard(state, cardId) {
  state.selectedCards.push(cardId);
  return state.selectedCards.length === 2;
}

export function isPairMatch(state) {
  const [firstCard, secondCard] = state.selectedCards.map((cardId) => findCard(state, cardId));
  return firstCard.id === secondCard.id;
}

export function matchSelectedCards(state) {
  state.selectedCards.forEach((cardId) => { findCard(state, cardId).isMatched = true; });
  state.matchedPairs += 1;
  state.selectedCards = [];
  return state.matchedPairs === PAIR_COUNT;
}

export function resetSelectedCards(state) {
  state.selectedCards = [];
  state.isLocked = false;
}

function findCard(state, cardId) {
  return state.cards.find((card) => card.instanceId === cardId);
}
