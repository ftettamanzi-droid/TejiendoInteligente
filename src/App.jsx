
import { useState } from 'react'
import Calculadora from './Calculadora'
import './App.css'

function App() {
  const [mostrarCalculadora, setMostrarCalculadora] = useState(false)

  return (
    <div className="app">
      <header className="header">
        <div className="logo">🧶 Tejiendo Inteligente</div>
        <span className="subtitle">Tu taller creativo</span>
      </header>

      <main className="main">

        {!mostrarCalculadora ? (
          <>
            <section className="welcome">
              <span className="eyebrow">TU ASISTENTE DE TEJIDO</span>
              <h1>¡Hola! ¿Qué vamos a tejer hoy?</h1>
              <p>
                Calcula puntos, adapta patrones y convierte
                tus ideas en tejidos únicos.
              </p>
            </section>

            <section className="options">

              <article className="option">
                <div className="option-icon">📷</div>
                <h2>Analizar un tejido</h2>
                <p>Sube una fotografía y descubre cómo reproducirlo.</p>
                <button>Analizar fotografía</button>
              </article>

              <article className="option">
                <div className="option-icon">🧮</div>
                <h2>Calcular mis puntos</h2>
                <p>Introduce tu muestra y calcula los puntos necesarios.</p>
                <button onClick={() => setMostrarCalculadora(true)}>
                  Empezar cálculo
                </button>
              </article>

              <article className="option">
                <div className="option-icon">📖</div>
                <h2>Mis patrones</h2>
                <p>Consulta y organiza tus proyectos de tejido.</p>
                <button>Ver mis patrones</button>
              </article>

              <article className="option">
                <div className="option-icon">🧵</div>
                <h2>Mis materiales</h2>
                <p>Organiza tus lanas, ovillos y agujas.</p>
                <button>Ver materiales</button>
              </article>

            </section>
          </>
        ) : (
          <>
            <button
              onClick={() => setMostrarCalculadora(false)}
              className="back-button"
            >
              ← Volver al inicio
            </button>

            <Calculadora />
          </>
        )}

      </main>

      <footer>
        Hecho con ❤️ y mucha lana
      </footer>
    </div>
  )
}

export default App
