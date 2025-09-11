"use client"

import type React from "react"
import { useState, useEffect } from "react"
import type { Pokemon, QuizQuestion, QuizResult } from "../types"
import { CheckCircle, XCircle, Clock } from "lucide-react"

interface QuizProps {
  pokemon: Pokemon
  questions: QuizQuestion[]
  onComplete: (result: QuizResult) => void
  onClose: () => void
}

const Quiz: React.FC<QuizProps> = ({ pokemon, questions, onComplete, onClose }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<{ [questionId: string]: string[] }>({})
  const [showResult, setShowResult] = useState(false)
  const [timeLeft, setTimeLeft] = useState(60) // 60 seconds per quiz
  const [quizCompleted, setQuizCompleted] = useState(false)

  useEffect(() => {
    if (timeLeft > 0 && !quizCompleted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && !quizCompleted) {
      handleTimeUp()
    }
  }, [timeLeft, quizCompleted])

  const currentQuestion = questions[currentQuestionIndex]

  const handleAnswerChange = (option: string, checked: boolean) => {
    const questionId = currentQuestion.id
    const currentAnswers = answers[questionId] || []

    if (currentQuestion.type === "single") {
      setAnswers({
        ...answers,
        [questionId]: checked ? [option] : [],
      })
    } else {
      if (checked) {
        setAnswers({
          ...answers,
          [questionId]: [...currentAnswers, option],
        })
      } else {
        setAnswers({
          ...answers,
          [questionId]: currentAnswers.filter((a) => a !== option),
        })
      }
    }
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      handleQuizComplete()
    }
  }

  const handleTimeUp = () => {
    if (!quizCompleted) {
      handleQuizComplete()
    }
  }

  const handleQuizComplete = () => {
    setQuizCompleted(true)

    let correctAnswers = 0

    questions.forEach((question) => {
      const userAnswers = answers[question.id] || []
      const correctAnswers_q = question.correctAnswers

      if (question.type === "single") {
        if (userAnswers.length === 1 && correctAnswers_q.includes(userAnswers[0])) {
          correctAnswers++
        }
      } else {
        const sortedUserAnswers = [...userAnswers].sort()
        const sortedCorrectAnswers = [...correctAnswers_q].sort()

        if (JSON.stringify(sortedUserAnswers) === JSON.stringify(sortedCorrectAnswers)) {
          correctAnswers++
        }
      }
    })

    const score = Math.round((correctAnswers / questions.length) * 100)
    const passed = correctAnswers >= Math.ceil(questions.length * 0.6) // 60% to pass

    const result: QuizResult = {
      score,
      totalQuestions: questions.length,
      passed,
      pokemonUnlocked: passed,
    }

    setTimeout(() => {
      onComplete(result)
    }, 2000)

    setShowResult(true)
  }

  const canProceed = () => {
    const currentAnswers = answers[currentQuestion.id] || []
    return currentAnswers.length > 0
  }

  const getImageSrc = (pokemon: Pokemon) => {
    return pokemon.sprites.front_default || `/placeholder.svg?height=100&width=100&query=${pokemon.name} pokemon`
  }

  if (showResult) {
    const correctAnswers = questions.filter((question) => {
      const userAnswers = answers[question.id] || []
      const correctAnswers_q = question.correctAnswers

      if (question.type === "single") {
        return userAnswers.length === 1 && correctAnswers_q.includes(userAnswers[0])
      } else {
        const sortedUserAnswers = [...userAnswers].sort()
        const sortedCorrectAnswers = [...correctAnswers_q].sort()
        return JSON.stringify(sortedUserAnswers) === JSON.stringify(sortedCorrectAnswers)
      }
    }).length

    return (
      <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body text-center p-4">
              {correctAnswers >= Math.ceil(questions.length * 0.6) ? (
                <>
                  <CheckCircle className="text-success mb-3" size={64} />
                  <h3 className="h3 text-success mb-2">¡Felicitaciones!</h3>
                  <p className="text-muted mb-4">Has capturado a {pokemon.name}</p>
                  <img
                    src={getImageSrc(pokemon) || "/placeholder.svg"}
                    alt={pokemon.name}
                    className="rounded mx-auto d-block mb-4"
                    style={{ width: "96px", height: "96px", objectFit: "cover" }}
                  />
                </>
              ) : (
                <>
                  <XCircle className="text-danger mb-3" size={64} />
                  <h3 className="h3 text-danger mb-2">¡Ups!</h3>
                  <p className="text-muted mb-4">No lograste capturar a {pokemon.name}</p>
                  <p className="small text-muted mb-4">Espera 5 minutos antes de intentar de nuevo</p>
                </>
              )}

              <div className="bg-light rounded p-3 mb-4">
                <p className="h5 mb-1">
                  {correctAnswers} / {questions.length} correctas
                </p>
                <p className="small text-muted mb-0">
                  Puntuación: {Math.round((correctAnswers / questions.length) * 100)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <div>
              <h5 className="modal-title">Quiz: {pokemon.name}</h5>
              <small className="text-muted">
                Pregunta {currentQuestionIndex + 1} de {questions.length}
              </small>
            </div>

            <div className="d-flex align-items-center">
              <div className="d-flex align-items-center text-warning me-3">
                <Clock size={18} />
                <span className="ms-1 fw-bold">{timeLeft}s</span>
              </div>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
          </div>

          <div className="modal-body">
            <div className="progress mb-4" style={{ height: "8px" }}>
              <div
                className="progress-bar bg-primary"
                style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            <div className="mb-4">
              <h6 className="fw-semibold mb-3">{currentQuestion.question}</h6>

              <div className="d-grid gap-2">
                {currentQuestion.options.map((option, index) => (
                  <div key={index} className="form-check p-3 border rounded">
                    <input
                      className="form-check-input"
                      type={currentQuestion.type === "single" ? "radio" : "checkbox"}
                      name={`question-${currentQuestion.id}`}
                      id={`option-${index}`}
                      value={option}
                      checked={(answers[currentQuestion.id] || []).includes(option)}
                      onChange={(e) => handleAnswerChange(option, e.target.checked)}
                    />
                    <label className="form-check-label text-capitalize" htmlFor={`option-${index}`}>
                      {option}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>

            <button
              type="button"
              onClick={handleNextQuestion}
              disabled={!canProceed()}
              className={`btn ${canProceed() ? "btn-primary" : "btn-outline-secondary"}`}
            >
              {currentQuestionIndex === questions.length - 1 ? "Finalizar" : "Siguiente"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Quiz
