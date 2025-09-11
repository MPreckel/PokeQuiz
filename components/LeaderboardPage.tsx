"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../contexts/AuthContext"
import { Trophy, Medal, Star, Crown } from "lucide-react"
import { mockLeaderboard } from "../lib/mockData"

interface LeaderboardEntry {
  username: string
  total_score: number
  pokemon_caught: number
}

const LeaderboardPage: React.FC = () => {
  const { profile } = useAuth()
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<"score" | "pokemon">("score")

  useEffect(() => {
    loadLeaderboard()
  }, [])

  const loadLeaderboard = async () => {
    try {
      // Simulate loading delay
      await new Promise((resolve) => setTimeout(resolve, 800))
      setLeaderboard(mockLeaderboard)
    } catch (error) {
      console.error("Error loading leaderboard:", error)
    } finally {
      setLoading(false)
    }
  }

  const getSortedLeaderboard = () => {
    const sorted = [...leaderboard]

    if (activeTab === "score") {
      return sorted.sort((a, b) => b.total_score - a.total_score)
    } else {
      return sorted.sort((a, b) => b.pokemon_caught - a.pokemon_caught)
    }
  }

  const getUserRank = (username: string) => {
    const sorted = getSortedLeaderboard()
    return sorted.findIndex((entry) => entry.username === username) + 1
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-gray-500 font-bold">#{rank}</span>
    }
  }

  const getRankBadgeClass = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white"
      case 2:
        return "bg-gradient-to-r from-gray-300 to-gray-500 text-white"
      case 3:
        return "bg-gradient-to-r from-amber-400 to-amber-600 text-white"
      default:
        return "bg-gray-100 text-gray-600"
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl p-6 shadow-md animate-pulse">
          <div className="h-8 bg-gray-300 rounded mb-4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2"></div>
        </div>
        <div className="space-y-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-md animate-pulse">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded w-1/3"></div>
                </div>
                <div className="h-6 bg-gray-300 rounded w-16"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const sortedLeaderboard = getSortedLeaderboard()
  const userRank = profile ? getUserRank(profile.username) : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Ranking Global</h1>
            <p className="text-purple-100">Compite con otros entrenadores Pokémon</p>
          </div>
          <Trophy className="w-16 h-16 text-yellow-300" />
        </div>
      </div>

      {/* User's Rank Card */}
      {profile && userRank > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-md border-2 border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-full ${getRankBadgeClass(userRank)}`}>{getRankIcon(userRank)}</div>
              <div>
                <h3 className="font-bold text-gray-800">Tu Posición</h3>
                <p className="text-gray-600">
                  {profile.username} - Puesto #{userRank}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-600">
                {activeTab === "score" ? profile.total_score : profile.pokemon_caught}
              </p>
              <p className="text-sm text-gray-500">{activeTab === "score" ? "puntos" : "pokémon"}</p>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab("score")}
            className={`flex-1 py-4 px-6 font-medium transition-colors ${
              activeTab === "score"
                ? "bg-blue-50 text-blue-600 border-b-2 border-blue-600"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <Star size={18} />
              <span>Por Puntuación</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("pokemon")}
            className={`flex-1 py-4 px-6 font-medium transition-colors ${
              activeTab === "pokemon"
                ? "bg-blue-50 text-blue-600 border-b-2 border-blue-600"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <Trophy size={18} />
              <span>Por Pokémon Capturados</span>
            </div>
          </button>
        </div>

        {/* Leaderboard */}
        <div className="p-6">
          <div className="space-y-3">
            {sortedLeaderboard.map((entry, index) => {
              const rank = index + 1
              const isCurrentUser = profile?.username === entry.username

              return (
                <div
                  key={entry.username}
                  className={`flex items-center justify-between p-4 rounded-lg transition-all ${
                    isCurrentUser ? "bg-blue-50 border-2 border-blue-200 shadow-md" : "bg-gray-50 hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-full ${getRankBadgeClass(rank)}`}>{getRankIcon(rank)}</div>
                    <div>
                      <h3 className={`font-bold ${isCurrentUser ? "text-blue-600" : "text-gray-800"}`}>
                        {entry.username}
                        {isCurrentUser && (
                          <span className="ml-2 text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">TÚ</span>
                        )}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {entry.total_score} puntos • {entry.pokemon_caught} Pokémon
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-800">
                      {activeTab === "score" ? entry.total_score : entry.pokemon_caught}
                    </p>
                    <p className="text-sm text-gray-500">{activeTab === "score" ? "puntos" : "pokémon"}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Achievement Info */}
      <div className="bg-white rounded-xl p-6 shadow-md">
        <h3 className="text-lg font-bold text-gray-800 mb-4">¿Cómo Funciona el Ranking?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Por Puntuación</h4>
            <ul className="space-y-1">
              <li>• Gana puntos completando quizzes</li>
              <li>• Mayor puntuación = mejor posición</li>
              <li>• Los puntos se acumulan por cada Pokémon capturado</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Por Pokémon Capturados</h4>
            <ul className="space-y-1">
              <li>• Cada Pokémon capturado cuenta como 1</li>
              <li>• Mayor cantidad = mejor posición</li>
              <li>• No importa la puntuación del quiz</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LeaderboardPage
