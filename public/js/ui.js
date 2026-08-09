import { GENERATIONS, PAIR_COUNT } from './config.js';

export function renderGenerationList(container, onSelect) {
  container.replaceChildren(...GENERATIONS.map((generation) => createGenerationButton(generation, onSelect)));
}

function createGenerationButton(generation, onSelect) {
  const button = document.createElement('button');
  button.className = 'generation-button';
  button.setAttribute('aria-label', `${generation.name} aus ${generation.region} starten`);
  button.innerHTML = `<img src="${generation.cover}" alt=""><span class="cover-play-icon" aria-hidden="true">▶</span>`;
  button.addEventListener('click', () => onSelect(generation));
  return button;
}

export function initializeGenerationCarousel() {
  const previousButton = document.querySelector('#previous-generation-button');
  const nextButton = document.querySelector('#next-generation-button');
  previousButton.addEventListener('click', () => scrollGenerationList(-1));
  nextButton.addEventListener('click', () => scrollGenerationList(1));
}

function scrollGenerationList(direction) {
  const list = document.querySelector('#generation-list');
  const distance = list.clientWidth * 0.8 * direction;
  list.scrollBy({ left: distance, behavior: 'smooth' });
}

export function renderBoard(container, state, onCardSelect) {
  const cards = state.cards.map((card) => createMemoryCard(card, state, onCardSelect));
  container.replaceChildren(...cards);
}

function createMemoryCard(card, state, onCardSelect) {
  const isRevealed = card.isMatched || state.selectedCards.includes(card.instanceId);
  const button = document.createElement('button');
  button.className = `memory-card${isRevealed ? ' is-revealed' : ''}${card.isMatched ? ' is-matched' : ''}`;
  button.dataset.cardId = card.instanceId;
  button.setAttribute('aria-label', isRevealed ? card.name : 'Verdeckte Karte');
  button.innerHTML = createCardMarkup(card);
  button.addEventListener('click', () => onCardSelect(card.instanceId));
  return button;
}

function createCardMarkup(card) {
  return `<span class="card-inner"><span class="card-face card-back"><span class="card-back-pokeball" aria-hidden="true"></span></span><span class="card-face card-front card-type-${card.primaryType}"><img src="${card.image}" alt="${card.name}"></span></span>`;
}

export function revealMemoryCard(cardId) {
  const card = getMemoryCard(cardId);
  card.classList.add('is-revealed');
  card.setAttribute('aria-label', card.querySelector('img').alt);
}

export function hideMemoryCards(cardIds) {
  cardIds.forEach((cardId) => {
    const card = getMemoryCard(cardId);
    card.classList.remove('is-revealed');
    card.setAttribute('aria-label', 'Verdeckte Karte');
  });
}

export function markMatchedCards(cardIds) {
  cardIds.forEach((cardId) => getMemoryCard(cardId).classList.add('is-matched'));
}

function getMemoryCard(cardId) {
  return document.querySelector(`[data-card-id="${cardId}"]`);
}

export function updateProgress(state) {
  const matchedCount = document.querySelector('#matched-count');
  const progressBar = document.querySelector('#progress-bar');
  matchedCount.innerHTML = `${state.matchedPairs} <small>/ ${PAIR_COUNT}</small>`;
  progressBar.style.width = `${(state.matchedPairs / PAIR_COUNT) * 100}%`;
}

export function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach((screen) => screen.classList.add('is-hidden'));
  document.querySelector(`#${screenId}`).classList.remove('is-hidden');
}

export function setLoading(isLoading, message = 'Pokémon werden gesammelt ...') {
  const loadingOverlay = document.querySelector('#loading-overlay');
  document.querySelector('#loading-back-button').classList.add('is-hidden');
  document.querySelector('#loading-message').textContent = message;
  loadingOverlay.classList.toggle('is-hidden', !isLoading);
}

export function showLoadingError(message) {
  setLoading(true, message);
  document.querySelector('#loading-back-button').classList.remove('is-hidden');
}

export function showSuccess(state) {
  const overlay = document.querySelector('#success-overlay');
  document.querySelector('#success-message').textContent = `${state.generation.name} · ${state.matchedPairs} Paare`; 
  overlay.classList.remove('is-hidden');
}

export function hideSuccess() {
  document.querySelector('#success-overlay').classList.add('is-hidden');
}

export function celebrateMatch(cardIds) {
  cardIds.forEach((cardId) => document.querySelector(`[data-card-id="${cardId}"]`)?.classList.add('is-celebrating'));
}
