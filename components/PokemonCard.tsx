"use client"

import type React from "react"
import type { Pokemon } from "../types"

interface PokemonCardProps {
  pokemon: Pokemon
  isOwned?: boolean
  onSelect?: (pokemon: Pokemon) => void
  showQuizButton?: boolean
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, isOwned = false, onSelect, showQuizButton = false }) => {
  const typeColors: { [key: string]: string } = {
    normal: "bg-secondary",
    fire: "bg-danger",
    water: "bg-primary",
    electric: "bg-warning",
    grass: "bg-success",
    ice: "bg-info",
    fighting: "bg-danger",
    poison: "text-bg-dark",
    ground: "text-bg-warning",
    flying: "bg-primary",
    psychic: "text-bg-light",
    bug: "bg-success",
    rock: "text-bg-warning",
    ghost: "text-bg-dark",
    dragon: "bg-primary",
    dark: "bg-dark",
    steel: "bg-secondary",
    fairy: "text-bg-light",
  }

  // Get the appropriate image based on pokemon name
  const getImageSrc = (pokemon: Pokemon) => {
    return pokemon.sprites.front_default || `/placeholder.svg?height=200&width=200&query=${pokemon.name} pokemon`
  }

  return (
    <div className={`card pokemon-card ${isOwned ? "border-success border-2" : ""}`}>
      <div className="position-relative">
        <img
          src={getImageSrc(pokemon) || "/placeholder.svg"}
          alt={pokemon.name}
          className={`card-img-top ${!isOwned ? "opacity-50" : ""}`}
          style={{ height: "200px", objectFit: "cover" }}
        />
        {isOwned && <span className="position-absolute top-0 end-0 m-2 badge bg-success">¡Capturado!</span>}
      </div>

      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title text-capitalize mb-0">{pokemon.name}</h5>
          <small className="text-muted">#{pokemon.id}</small>
        </div>

        <div className="d-flex flex-wrap gap-1 mb-3">
          {pokemon.types.map((type) => (
            <span key={type.type.name} className={`badge ${typeColors[type.type.name] || "bg-secondary"}`}>
              {type.type.name}
            </span>
          ))}
        </div>

        <div className="small text-muted mb-3">
          <div>Altura: {pokemon.height / 10} m</div>
          <div>Peso: {pokemon.weight / 10} kg</div>
        </div>

        {showQuizButton && !isOwned && (
          <button onClick={() => onSelect?.(pokemon)} className="btn btn-pokemon w-100">
            ¡Intentar capturar!
          </button>
        )}

        {showQuizButton && isOwned && (
          <div className="text-center text-success fw-bold py-2">Ya tienes este Pokémon</div>
        )}
      </div>
    </div>
  )
}

export default PokemonCard
