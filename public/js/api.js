import { API_ROOT, PAIR_COUNT } from './config.js';

async function requestJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error('Die Pokémon konnten nicht geladen werden.');
  return response.json();
}

function pickRandomItems(items, count) {
  const shuffledItems = [...items];
  for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledItems[index], shuffledItems[randomIndex]] = [shuffledItems[randomIndex], shuffledItems[index]];
  }
  return shuffledItems.slice(0, count);
}

function getPokemonCard(data) {
  const artwork = data.sprites.other['official-artwork'].front_default;
  const primaryType = data.types[0].type.name;
  return { id: data.id, name: data.name, image: artwork || data.sprites.front_default, primaryType };
}

async function fetchPokemonCard(species) {
  const response = await fetch(`${API_ROOT}/pokemon/${species.name}`);
  if (response.ok) return getPokemonCard(await response.json());
  return fetchDefaultPokemonCard(species.url);
}

async function fetchDefaultPokemonCard(speciesUrl) {
  const species = await requestJson(speciesUrl);
  const defaultVariety = species.varieties.find((variety) => variety.is_default);
  const data = await requestJson(defaultVariety.pokemon.url);
  return getPokemonCard(data);
}

async function fetchPokemonCards(species) {
  const pokemonCards = [];
  for (let index = 0; index < species.length; index += 8) {
    const batch = species.slice(index, index + 8);
    const loadedCards = await Promise.all(batch.map(fetchPokemonCard));
    pokemonCards.push(...loadedCards);
  }
  return pokemonCards;
}

export async function loadRandomPokemon(generationId) {
  const generation = await requestJson(`${API_ROOT}/generation/${generationId}`);
  const species = pickRandomItems(generation.pokemon_species, PAIR_COUNT);
  return fetchPokemonCards(species);
}
