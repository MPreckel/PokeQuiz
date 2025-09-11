"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../contexts/AuthContext"
import type { UserPokemon, Pokemon } from "../types"
import PokemonCard from "./PokemonCard"
import { Award, Calendar, Star } from "lucide-react"
import { mockUserPokemon, mockPokemon } from "../lib/mockData"

const CollectionPage: React.FC = () => {
  const { user } = useAuth()
  const [userPokemon, setUserPokemon] = useState<UserPokemon[]>([])
  const [pokemonDetails, setPokemonDetails] = useState<{ [key: number]: Pokemon }>({})
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState<"recent" | "score" | "name">("recent")

  useEffect(() => {
    if (user) {
      loadCollection()
    }
  }, [user])

  const loadCollection = async () => {
    if (!user) return

    try {
      // Simulate loading delay
      await new Promise((resolve) => setTimeout(resolve, 800))

      setUserPokemon(mockUserPokemon)

      // Create details map from mock data
      const detailsMap: { [key: number]: Pokemon } = {}
      mockPokemon.forEach((pokemon) => {
        detailsMap[pokemon.id] = pokemon
      })

      setPokemonDetails(detailsMap)
    } catch (error) {
      console.error("Error loading collection:", error)
    } finally {
      setLoading(false)
    }
  }

  const getSortedPokemon = () => {
    const sorted = [...userPokemon]

    switch (sortBy) {
      case "recent":
        return sorted.sort((a, b) => new Date(b.caught_at).getTime() - new Date(a.caught_at).getTime())
      case "score":
        return sorted.sort((a, b) => b.quiz_score - a.quiz_score)
      case "name":
        return sorted.sort((a, b) => a.pokemon_name.localeCompare(b.pokemon_name))
      default:
        return sorted
    }
  }

  const getCollectionStats = () => {
    const totalPokemon = userPokemon.length
    const totalScore = userPokemon.reduce((sum, p) => sum + p.quiz_score, 0)
    const averageScore = totalPokemon > 0 ? Math.round(totalScore / totalPokemon) : 0
    const perfectScores = userPokemon.filter((p) => p.quiz_score === 100).length

    return { totalPokemon, totalScore, averageScore, perfectScores }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl p-6 shadow-md animate-pulse">
          <div className="h-8 bg-gray-300 rounded mb-4"></div>
          <div className="grid grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-300 rounded"></div>
            ))}
          </div>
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

  const stats = getCollectionStats()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Mi Colección Pokémon</h1>
        <p className="text-green-100">
          {stats.totalPokemon > 0
            ? `Has capturado ${stats.totalPokemon} Pokémon únicos`
            : "Tu colección está esperando el primer Pokémon"}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-full">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Total Capturados</p>
              <p className="text-2xl font-bold text-gray-800">{stats.totalPokemon}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-full">
              <Star className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Puntuación Total</p>
              <p className="text-2xl font-bold text-gray-800">{stats.totalScore}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center">
            <div className="bg-yellow-100 p-3 rounded-full">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Promedio</p>
              <p className="text-2xl font-bold text-gray-800">{stats.averageScore}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center">
            <div className="bg-purple-100 p-3 rounded-full">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Puntuación Perfecta</p>
              <p className="text-2xl font-bold text-gray-800">{stats.perfectScores}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Collection */}
      <div className="bg-white rounded-xl p-6 shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Tu Colección</h2>

          {userPokemon.length > 0 && (
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="recent">Más recientes</option>
              <option value="score">Mayor puntuación</option>
              <option value="name">Nombre A-Z</option>
            </select>
          )}
        </div>

        {userPokemon.length === 0 ? (
          <div className="text-center py-12">
            <Award className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-medium text-gray-500 mb-2">Tu colección está vacía</h3>
            <p className="text-gray-400 mb-6">¡Explora y completa quizzes para capturar tu primer Pokémon!</p>
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:from-blue-600 hover:to-purple-700 transition-all duration-200">
              Explorar Pokémon
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {getSortedPokemon().map((userPoke) => {
                const pokemon = pokemonDetails[userPoke.pokemon_id]
                if (!pokemon) return null

                return (
                  <div key={userPoke.id} className="relative">
                    <PokemonCard pokemon={pokemon} isOwned={true} />
                    <div className="absolute top-2 left-2 bg-white rounded-lg p-2 shadow-md text-xs">
                      <div className="flex items-center text-yellow-600 mb-1">
                        <Star size={12} className="mr-1" />
                        <span className="font-bold">{userPoke.quiz_score}</span>
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Calendar size={12} className="mr-1" />
                        <span>{new Date(userPoke.caught_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CollectionPage
