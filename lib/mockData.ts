import type { Pokemon, UserProfile, UserPokemon, QuizQuestion } from "../types"

// Mock Pokemon data
export const mockPokemon: Pokemon[] = [
  {
    id: 1,
    name: "bulbasaur",
    height: 7,
    weight: 69,
    sprites: {
      front_default: "/bulbasaur-pokemon-green-grass-type.jpg",
    },
    types: [{ type: { name: "grass", url: "" } }, { type: { name: "poison", url: "" } }],
    stats: [
      { base_stat: 45, stat: { name: "hp" } },
      { base_stat: 49, stat: { name: "attack" } },
      { base_stat: 49, stat: { name: "defense" } },
    ],
    species: { url: "" },
  },
  {
    id: 4,
    name: "charmander",
    height: 6,
    weight: 85,
    sprites: {
      front_default: "/charmander-pokemon-fire-orange-lizard.jpg",
    },
    types: [{ type: { name: "fire", url: "" } }],
    stats: [
      { base_stat: 39, stat: { name: "hp" } },
      { base_stat: 52, stat: { name: "attack" } },
      { base_stat: 43, stat: { name: "defense" } },
    ],
    species: { url: "" },
  },
  {
    id: 7,
    name: "squirtle",
    height: 5,
    weight: 90,
    sprites: {
      front_default: "/squirtle-pokemon-water-blue-turtle.jpg",
    },
    types: [{ type: { name: "water", url: "" } }],
    stats: [
      { base_stat: 44, stat: { name: "hp" } },
      { base_stat: 48, stat: { name: "attack" } },
      { base_stat: 65, stat: { name: "defense" } },
    ],
    species: { url: "" },
  },
  {
    id: 25,
    name: "pikachu",
    height: 4,
    weight: 60,
    sprites: {
      front_default: "/pikachu-pokemon-electric-yellow-mouse.jpg",
    },
    types: [{ type: { name: "electric", url: "" } }],
    stats: [
      { base_stat: 35, stat: { name: "hp" } },
      { base_stat: 55, stat: { name: "attack" } },
      { base_stat: 40, stat: { name: "defense" } },
    ],
    species: { url: "" },
  },
  {
    id: 150,
    name: "mewtwo",
    height: 20,
    weight: 1220,
    sprites: {
      front_default: "/mewtwo-pokemon-psychic-purple-legendary.jpg",
    },
    types: [{ type: { name: "psychic", url: "" } }],
    stats: [
      { base_stat: 106, stat: { name: "hp" } },
      { base_stat: 110, stat: { name: "attack" } },
      { base_stat: 90, stat: { name: "defense" } },
    ],
    species: { url: "" },
  },
]

// Mock user profile
export const mockUserProfile: UserProfile = {
  id: "demo-user",
  email: "demo@pokequiz.com",
  username: "EntrenadorDemo",
  total_score: 450,
  pokemon_caught: 3,
  created_at: new Date().toISOString(),
}

// Mock user Pokemon collection
export const mockUserPokemon: UserPokemon[] = [
  {
    id: "1",
    user_id: "demo-user",
    pokemon_id: 1,
    pokemon_name: "bulbasaur",
    caught_at: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    quiz_score: 85,
  },
  {
    id: "2",
    user_id: "demo-user",
    pokemon_id: 25,
    pokemon_name: "pikachu",
    caught_at: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
    quiz_score: 95,
  },
  {
    id: "3",
    user_id: "demo-user",
    pokemon_id: 4,
    pokemon_name: "charmander",
    caught_at: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
    quiz_score: 75,
  },
]

// Mock types
export const mockTypes: string[] = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
]

// Mock leaderboard
export const mockLeaderboard = [
  { username: "PokeMaster2024", total_score: 1250, pokemon_caught: 15 },
  { username: "AshKetchum", total_score: 980, pokemon_caught: 12 },
  { username: "MistyWater", total_score: 875, pokemon_caught: 10 },
  { username: "BrockRock", total_score: 720, pokemon_caught: 8 },
  { username: "EntrenadorDemo", total_score: 450, pokemon_caught: 3 },
  { username: "TeamRocket", total_score: 320, pokemon_caught: 4 },
  { username: "ProfOak", total_score: 280, pokemon_caught: 2 },
  { username: "GaryOak", total_score: 150, pokemon_caught: 1 },
]

// Generate mock quiz questions
export const generateMockQuiz = (pokemon: Pokemon): QuizQuestion[] => {
  const questions: QuizQuestion[] = [
    {
      id: `${pokemon.id}-1`,
      question: `¿Cuál es el tipo principal de ${pokemon.name}?`,
      type: "single",
      options: [pokemon.types[0].type.name, "normal", "fighting", "flying"],
      correctAnswers: [pokemon.types[0].type.name],
      pokemon,
    },
    {
      id: `${pokemon.id}-2`,
      question: `¿Cuánto pesa ${pokemon.name}?`,
      type: "single",
      options: [
        `${pokemon.weight / 10} kg`,
        `${pokemon.weight / 5} kg`,
        `${pokemon.weight * 2} kg`,
        `${pokemon.weight} kg`,
      ],
      correctAnswers: [`${pokemon.weight / 10} kg`],
      pokemon,
    },
    {
      id: `${pokemon.id}-3`,
      question: `¿Cuáles son las características de ${pokemon.name}?`,
      type: "multiple",
      options: ["Es un Pokémon", "Puede evolucionar", "Es legendario", "Tiene habilidades especiales"],
      correctAnswers: ["Es un Pokémon", "Tiene habilidades especiales"],
      pokemon,
    },
  ]

  return questions
}
