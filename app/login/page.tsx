"use client"

import type React from "react"
import { useState } from "react"
import { useAuth } from "../../contexts/AuthContext"
import { Zap, Star } from "lucide-react"
import { useRouter } from "next/navigation"

const LoginPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [username, setUsername] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const { signIn, signUp } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      if (isLogin) {
        const { error } = await signIn(email, password)
        if (error) {
          setError(error.message)
        } else {
          router.push("/")
        }
      } else {
        const { error } = await signUp(email, password, username)
        if (error) {
          setError(error.message)
        } else {
          router.push("/")
        }
      }
    } catch (err) {
      setError("Ha ocurrido un error inesperado")
    } finally {
      setLoading(false)
    }
  }

  const handleDemoLogin = async () => {
    setEmail("demo@pokequiz.com")
    setPassword("demo123")
    setLoading(true)

    const { error } = await signIn("demo@pokequiz.com", "demo123")
    if (error) {
      setError(error.message)
    } else {
      router.push("/")
    }

    setLoading(false)
  }

  return (
    <div className="gradient-bg min-vh-100 d-flex align-items-center justify-content-center p-4">
      <div className="bg-white rounded shadow-lg p-4 w-100" style={{ maxWidth: "28rem" }}>
        {/* Header */}
        <div className="text-center mb-4">
          <div className="d-flex align-items-center justify-content-center mb-3">
            <Zap className="text-warning me-2" size={32} />
            <h1 className="h2 fw-bold text-dark mb-0">PokéQuiz</h1>
            <Star className="text-warning ms-2" size={24} />
          </div>
          <p className="text-muted">{isLogin ? "¡Bienvenido de vuelta, entrenador!" : "¡Únete a la aventura!"}</p>
        </div>

        {/* Demo Button */}
        <div className="mb-4">
          <button
            onClick={handleDemoLogin}
            disabled={loading}
            className={`btn w-100 py-2 fw-bold ${loading ? "btn-secondary" : "btn-success"}`}
          >
            🎮 Probar Demo
          </button>
          <p className="small text-muted text-center mt-2">Acceso instantáneo sin registro</p>
        </div>

        <div className="position-relative mb-4">
          <hr className="my-3" />
          <span className="position-absolute top-50 start-50 translate-middle bg-white px-2 text-muted small">o</span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="mb-3">
              <label className="form-label fw-medium">Nombre de usuario</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-control"
                placeholder="Tu nombre de entrenador"
                required={!isLogin}
              />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label fw-medium">Correo electrónico</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control"
              placeholder="tu@email.com"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-medium">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-control"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div className="alert alert-danger py-2" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`btn w-100 py-2 fw-bold ${loading ? "btn-secondary" : "btn-primary"}`}
          >
            {loading ? "Cargando..." : isLogin ? "Iniciar sesión" : "Crear cuenta"}
          </button>
        </form>

        {/* Toggle */}
        <div className="text-center mt-4">
          <p className="text-muted mb-0">
            {isLogin ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="btn btn-link p-0 ms-2 fw-bold text-decoration-none"
            >
              {isLogin ? "Regístrate" : "Inicia sesión"}
            </button>
          </p>
        </div>

        {/* Info */}
        <div className="mt-4 p-3 bg-light rounded border border-primary">
          <p className="fw-bold mb-1 text-dark">✨ Demo Completo</p>
          <p className="small text-dark mb-0">
            Explora todas las funcionalidades con datos simulados. Perfecto para probar la UI/UX sin configuración
            adicional.
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
