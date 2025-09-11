"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useAuth } from "../contexts/AuthContext"
import type { Pokemon } from "../types"
import PokemonCard from "./PokemonCard"
import { Sparkles, TrendingUp, Award } from "lucide-react"
import { mockPokemon } from "../lib/mockData"

const HomePage: React.FC = () => {
  const { profile } = useAuth()
  const [featuredPokemon, setFeaturedPokemon] = useState<Pokemon[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadFeaturedPokemon = async () => {
      try {
        // Simulate loading delay
        await new Promise((resolve) => setTimeout(resolve, 800))

        // Get first 4 Pokemon as featured
        setFeaturedPokemon(mockPokemon.slice(0, 4))
      } catch (error) {
        console.error("Error loading featured Pokemon:", error)
      } finally {
        setLoading(false)
      }
    }

    loadFeaturedPokemon()
  }, [])

  return (
    <div className="container-fluid">
      <div className="gradient-bg rounded p-4 text-white mb-4">
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <h1 className="h2 fw-bold mb-2">¡Bienvenido, {profile?.username}!</h1>
            <p className="h5 opacity-75">Tu aventura Pokémon te espera</p>
          </div>
          <Sparkles className="text-warning" size={64} />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="bg-primary bg-opacity-10 p-3 rounded-circle">
                  <TrendingUp className="text-primary" size={24} />
                </div>
                <div className="ms-3">
                  <p className="small text-muted mb-1">Puntuación Total</p>
                  <p className="h4 fw-bold mb-0">{profile?.total_score || 0}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="bg-success bg-opacity-10 p-3 rounded-circle">
                  <Award className="text-success" size={24} />
                </div>
                <div className="ms-3">
                  <p className="small text-muted mb-1">Pokémon Capturados</p>
                  <p className="h4 fw-bold mb-0">{profile?.pokemon_caught || 0}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="bg-warning bg-opacity-10 p-3 rounded-circle">
                  <Sparkles className="text-warning" size={24} />
                </div>
                <div className="ms-3">
                  <p className="small text-muted mb-1">Rango</p>
                  <p className="h5 fw-bold mb-0">
                    {profile?.pokemon_caught &&
                      (profile?.pokemon_caught === 0
                        ? "Novato"
                        : profile?.pokemon_caught < 10
                          ? "Entrenador"
                          : profile?.pokemon_caught < 50
                            ? "Experto"
                            : "Maestro")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Pokemon */}
      <div className="mb-4">
        <h2 className="h3 fw-bold mb-3">Pokémon Destacados</h2>

        {loading ? (
          <div className="row g-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="col-12 col-md-6 col-lg-3">
                <div className="card">
                  <div className="card-body">
                    <div className="bg-secondary rounded mb-3" style={{ height: "200px" }}></div>
                    <div className="bg-secondary rounded mb-2" style={{ height: "1rem" }}></div>
                    <div className="bg-secondary rounded" style={{ height: "0.75rem", width: "66%" }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="row g-3">
            {featuredPokemon.map((pokemon) => (
              <div key={pokemon.id} className="col-12 col-md-6 col-lg-3">
                <PokemonCard pokemon={pokemon} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-body">
          <h3 className="h4 fw-bold mb-3">¿Qué quieres hacer?</h3>
          <div className="row g-3">
            <div className="col-12 col-md-4">
              <button className="btn btn-primary w-100 py-3 fw-bold">Explorar Pokémon</button>
            </div>
            <div className="col-12 col-md-4">
              <button className="btn btn-success w-100 py-3 fw-bold">Ver Mi Colección</button>
            </div>
            <div className="col-12 col-md-4">
              <button className="btn btn-pokemon w-100 py-3 fw-bold">Ranking Global</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
