// Pokemon types from PokeAPI
export interface Pokemon {
  id: number
  name: string
  height: number
  weight: number
  sprites: {
    front_default: string
    front_shiny?: string
  }
  types: Array<{
    type: {
      name: string
      url: string
    }
  }>
  stats: Array<{
    base_stat: number
    stat: {
      name: string
    }
  }>
  species: {
    url: string
  }
}

export interface PokemonSpecies {
  flavor_text_entries: Array<{
    flavor_text: string
    language: {
      name: string
    }
  }>
  genera: Array<{
    genus: string
    language: {
      name: string
    }
  }>
}

export interface PokemonType {
  name: string
  pokemon: Array<{
    pokemon: {
      name: string
      url: string
    }
  }>
}

// Quiz types
export interface QuizQuestion {
  id: string
  question: string
  type: "single" | "multiple"
  options: string[]
  correctAnswers: string[]
  pokemon: Pokemon
}

export interface QuizResult {
  score: number
  totalQuestions: number
  passed: boolean
  pokemonUnlocked: boolean
}

// Database types
export interface UserProfile {
  id: string
  email: string
  username: string
  total_score: number
  pokemon_caught: number
  created_at: string
}

export interface UserPokemon {
  id: string
  user_id: string
  pokemon_id: number
  pokemon_name: string
  caught_at: string
  quiz_score: number
}

export interface QuizAttempt {
  id: string
  user_id: string
  pokemon_id: number
  score: number
  passed: boolean
  attempted_at: string
  cooldown_until?: string
}
