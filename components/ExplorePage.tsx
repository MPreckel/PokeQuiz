"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Search, Filter, Zap } from "lucide-react"
import type { Pokemon, QuizQuestion, QuizResult, UserPokemon } from "../types"
import { useAuth } from "../contexts/AuthContext"
import PokemonCard from "./PokemonCard"
import Quiz from "./Quiz"
import { mockPokemon, mockTypes, mockUserPokemon, generateMockQuiz } from "../lib/mockData"

const ExplorePage: React.FC = () => {
  const { user, profile, refreshProfile } = useAuth()
  const [pokemon, setPokemon] = useState<Pokemon[]>([])
  const [filteredPokemon, setFilteredPokemon] = useState<Pokemon[]>([])
  const [userPokemon, setUserPokemon] = useState<UserPokemon[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [availableTypes, setAvailableTypes] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)

  // Quiz state
  const [showQuiz, setShowQuiz] = useState(false)
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null)
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([])
  const [cooldownMessage, setCooldownMessage] = useState<string>("")

  useEffect(() => {
    loadPokemon()
    loadUserPokemon()
    loadTypes()
  }, [])

  useEffect(() => {
    filterPokemon()
  }, [pokemon, searchTerm, selectedTypes])

  const loadPokemon = async () => {
    try {
      // Simulate loading delay
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setPokemon(mockPokemon)
    } catch (error) {
      console.error("Error loading Pokemon:", error)
    } finally {
      setLoading(false)
    }
  }

  const loadUserPokemon = async () => {
    if (!user) return

    try {
      setUserPokemon(mockUserPokemon)
    } catch (error) {
      console.error("Error loading user Pokemon:", error)
    }
  }

  const loadTypes = async () => {
    try {
      setAvailableTypes(mockTypes)
    } catch (error) {
      console.error("Error loading types:", error)
    }
  }

  const filterPokemon = () => {
    let filtered = [...pokemon]

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    }

    // Filter by types
    if (selectedTypes.length > 0) {
      filtered = filtered.filter((p) =>
        selectedTypes.every((selectedType) => p.types.some((type) => type.type.name === selectedType)),
      )
    }

    setFilteredPokemon(filtered)
  }

  const handleTypeToggle = (typeName: string) => {
    setSelectedTypes((prev) => (prev.includes(typeName) ? prev.filter((t) => t !== typeName) : [...prev, typeName]))
  }

  const handleStartQuiz = async (pokemon: Pokemon) => {
    if (!user) return

    // Mock cooldown check (simulate some Pokemon having cooldown)
    if (pokemon.id === 150) {
      // Mewtwo has cooldown
      setCooldownMessage("Debes esperar 3:45 antes de reintentar con este Pokémon.")
      setTimeout(() => setCooldownMessage(""), 3000)
      return
    }

    try {
      const questions = generateMockQuiz(pokemon)
      setSelectedPokemon(pokemon)
      setQuizQuestions(questions)
      setShowQuiz(true)
    } catch (error) {
      console.error("Error generating quiz:", error)
    }
  }

  const handleQuizComplete = async (result: QuizResult) => {
    if (!user || !selectedPokemon) return

    try {
      if (result.passed) {
        // Add Pokemon to mock collection
        const newUserPokemon = {
          id: Date.now().toString(),
          user_id: user.id,
          pokemon_id: selectedPokemon.id,
          pokemon_name: selectedPokemon.name,
          caught_at: new Date().toISOString(),
          quiz_score: result.score,
        }

        setUserPokemon((prev) => [newUserPokemon, ...prev])

        // Mock profile update
        if (profile) {
          profile.total_score += result.score
          profile.pokemon_caught += 1
        }
      }
    } catch (error) {
      console.error("Error completing quiz:", error)
    }

    setShowQuiz(false)
    setSelectedPokemon(null)
    setQuizQuestions([])
  }

  const isPokemonOwned = (pokemonId: number) => {
    return userPokemon.some((up) => up.pokemon_id === pokemonId)
  }

  const typeColors: { [key: string]: string } = {
    normal: "bg-gray-400",
    fire: "bg-red-500",
    water: "bg-blue-500",
    electric: "bg-yellow-500",
    grass: "bg-green-500",
    ice: "bg-blue-300",
    fighting: "bg-red-700",
    poison: "bg-purple-500",
    ground: "bg-yellow-600",
    flying: "bg-indigo-400",
    psychic: "bg-pink-500",
    bug: "bg-green-400",
    rock: "bg-yellow-800",
    ghost: "bg-purple-700",
    dragon: "bg-indigo-700",
    dark: "bg-gray-800",
    steel: "bg-gray-500",
    fairy: "bg-pink-300",
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl p-6 shadow-md animate-pulse">
          <div className="h-8 bg-gray-300 rounded mb-4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-md animate-pulse">
              <div className="bg-gray-300 h-48 rounded-lg mb-4"></div>
              <div className="bg-gray-300 h-4 rounded mb-2"></div>
              <div className="bg-gray-300 h-3 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Explorar Pokémon</h1>
        <p className="text-gray-600">Descubre nuevos Pokémon y completa quizzes para capturarlos</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl p-6 shadow-md space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar Pokémon..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Filter size={18} />
            <span>Filtros</span>
            {selectedTypes.length > 0 && (
              <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs">{selectedTypes.length}</span>
            )}
          </button>
        </div>

        {/* Type Filters */}
        {showFilters && (
          <div className="border-t pt-4">
            <h3 className="font-medium text-gray-700 mb-3">Filtrar por tipo:</h3>
            <div className="flex flex-wrap gap-2">
              {availableTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => handleTypeToggle(type)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedTypes.includes(type)
                      ? `text-white ${typeColors[type] || "bg-gray-400"}`
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {selectedTypes.length > 0 && (
              <button onClick={() => setSelectedTypes([])} className="mt-3 text-sm text-blue-600 hover:text-blue-700">
                Limpiar filtros
              </button>
            )}
          </div>
        )}
      </div>

      {/* Cooldown Message */}
      {cooldownMessage && (
        <div className="bg-orange-50 border border-orange-200 text-orange-700 p-4 rounded-lg">
          <div className="flex items-center">
            <Zap className="w-5 h-5 mr-2" />
            {cooldownMessage}
          </div>
        </div>
      )}

      {/* Results */}
      <div className="bg-white rounded-xl p-6 shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Pokémon ({filteredPokemon.length})</h2>
        </div>

        {filteredPokemon.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Search className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>No se encontraron Pokémon con esos criterios</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPokemon.map((pokemon) => (
              <PokemonCard
                key={pokemon.id}
                pokemon={pokemon}
                isOwned={isPokemonOwned(pokemon.id)}
                onSelect={handleStartQuiz}
                showQuizButton={true}
              />
            ))}
          </div>
        )}
      </div>

      {/* Quiz Modal */}
      {showQuiz && selectedPokemon && quizQuestions.length > 0 && (
        <Quiz
          pokemon={selectedPokemon}
          questions={quizQuestions}
          onComplete={handleQuizComplete}
          onClose={() => {
            setShowQuiz(false)
            setSelectedPokemon(null)
            setQuizQuestions([])
          }}
        />
      )}
    </div>
  )
}

export default ExplorePage
