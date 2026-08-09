import { loadRandomPokemon } from './api.js';
import { createDeck, createGameState, canRevealCard, isPairMatch, matchSelectedCards, resetSelectedCards, revealCard } from './game.js';
import { celebrateMatch, hideMemoryCards, hideSuccess, initializeGenerationCarousel, markMatchedCards, renderBoard, renderGenerationList, revealMemoryCard, setLoading, showLoadingError, showScreen, showSuccess, updateProgress } from './ui.js';

let gameState = null;

function initializeApp() {
  renderGenerationList(document.querySelector('#generation-list'), startGame);
  initializeGenerationCarousel();
  addButtonListeners();
}

function addButtonListeners() {
  document.querySelector('#end-button').addEventListener('click', showMenu);
  document.querySelector('#play-again-button').addEventListener('click', restartGame);
  document.querySelector('#choose-generation-button').addEventListener('click', showMenu);
  document.querySelector('#loading-back-button').addEventListener('click', showMenu);
}

async function startGame(generation) {
  showScreen('game-screen');
  hideSuccess();
  setLoading(true);
  try {
    const pokemonCards = await loadRandomPokemon(generation.id);
    gameState = createGameState(generation, createDeck(pokemonCards));
    renderCurrentBoard();
  } catch (error) {
    showLoadingError(error.message);
    return;
  }
  setLoading(false);
}

function renderCurrentBoard() {
  renderBoard(document.querySelector('#game-board'), gameState, handleCardSelection);
  updateProgress(gameState);
}

function handleCardSelection(cardId) {
  if (!canRevealCard(gameState, cardId)) return;
  const hasSecondSelection = revealCard(gameState, cardId);
  revealMemoryCard(cardId);
  if (hasSecondSelection) evaluateSelection();
}

function evaluateSelection() {
  gameState.isLocked = true;
  if (isPairMatch(gameState)) return handleMatchingPair();
  window.setTimeout(handleMismatchedPair, 800);
}

function handleMatchingPair() {
  const matchedCardIds = [...gameState.selectedCards];
  const isComplete = matchSelectedCards(gameState);
  markMatchedCards(matchedCardIds);
  updateProgress(gameState);
  celebrateMatch(matchedCardIds);
  gameState.isLocked = false;
  if (isComplete) window.setTimeout(() => showSuccess(gameState), 600);
}

function handleMismatchedPair() {
  const mismatchedCardIds = [...gameState.selectedCards];
  resetSelectedCards(gameState);
  hideMemoryCards(mismatchedCardIds);
}

function restartGame() {
  if (!gameState) return;
  startGame(gameState.generation);
}

function showMenu() {
  hideSuccess();
  showScreen('menu-screen');
}

initializeApp();
