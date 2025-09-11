"use client"

import type React from "react"
import { Home, Search, Trophy, User, LogOut } from "lucide-react"
import { useAuth } from "../contexts/AuthContext"

interface LayoutProps {
  children: React.ReactNode
  currentPage: "home" | "explore" | "collection" | "leaderboard"
  onNavigate: (page: "home" | "explore" | "collection" | "leaderboard") => void
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, onNavigate }) => {
  const { profile, signOut } = useAuth()

  const navItems = [
    { key: "home", icon: Home, label: "Inicio" },
    { key: "explore", icon: Search, label: "Explorar" },
    { key: "collection", icon: User, label: "Colección" },
    { key: "leaderboard", icon: Trophy, label: "Ranking" },
  ] as const

  return (
    <div
      className="min-vh-100"
      style={{ background: "linear-gradient(135deg, #e3f2fd 0%, #fff3e0 50%, #ffebee 100%)" }}
    >
      {/* Header */}
      <header className="bg-white shadow-sm border-bottom border-primary border-2">
        <div className="container-fluid py-3">
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              <h1 className="h3 fw-bold text-primary mb-0 me-4">PokéQuiz</h1>
              {profile && (
                <div className="small text-muted">
                  <span className="fw-medium">{profile.username}</span>
                  <span className="ms-2 text-primary fw-bold">Score: {profile.total_score}</span>
                  <span className="ms-2 text-success">Pokémon: {profile.pokemon_caught}</span>
                </div>
              )}
            </div>

            <button onClick={signOut} className="btn btn-outline-danger btn-sm d-flex align-items-center">
              <LogOut size={16} className="me-1" />
              <span>Salir</span>
            </button>
          </div>
        </div>
      </header>

      <div className="d-flex">
        {/* Sidebar */}
        <aside
          className="bg-white shadow border-end border-primary border-2"
          style={{ width: "16rem", minHeight: "calc(100vh - 80px)" }}
        >
          <nav className="p-3">
            <ul className="list-unstyled">
              {navItems.map(({ key, icon: Icon, label }) => (
                <li key={key} className="mb-2">
                  <button
                    onClick={() => onNavigate(key)}
                    className={`btn w-100 d-flex align-items-center text-start ${
                      currentPage === key ? "btn-primary" : "btn-outline-secondary"
                    }`}
                  >
                    <Icon size={20} className="me-2" />
                    <span>{label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-fill p-4">
          <div className="container-fluid" style={{ maxWidth: "72rem" }}>
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default Layout
