"use client"

import type React from "react"
import { useState } from "react"
import Layout from "./Layout"
import HomePage from "./HomePage"
import ExplorePage from "./ExplorePage"
import CollectionPage from "./CollectionPage"
import LeaderboardPage from "./LeaderboardPage"

const Dashboard: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<"home" | "explore" | "collection" | "leaderboard">("home")

  const handleNavigate = (page: "home" | "explore" | "collection" | "leaderboard") => {
    setCurrentPage(page)
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />
      case "explore":
        return <ExplorePage />
      case "collection":
        return <CollectionPage />
      case "leaderboard":
        return <LeaderboardPage />
      default:
        return <HomePage />
    }
  }

  return (
    <Layout currentPage={currentPage} onNavigate={handleNavigate}>
      {renderCurrentPage()}
    </Layout>
  )
}

export default Dashboard
