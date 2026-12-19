
import { useState } from 'react'

function Calculadora() {
  const [tipo, setTipo] = useState('crochet')
  const [aguja, setAguja] = useState(4)

  const [puntos, setPuntos] = useState(10)
  const [anchoMuestra, setAnchoMuestra] = useState(5)
  const [vueltas, setVueltas] = useState(10)
  const [altoMuestra, setAltoMuestra] = useState(4)

  const [anchoDeseado, setAnchoDeseado] = useState(100)
  const [altoDeseado, setAltoDeseado] = useState(80)

  const [repeticion, setRepeticion] = useState(1)
  const [bordes, setBordes] = useState(0)

  const datosValidos =
    puntos > 0 &&
    anchoMuestra > 0 &&
    vueltas > 0 &&
    altoMuestra > 0 &&
    anchoDeseado > 0 &&
    altoDeseado > 0 &&
    repeticion >= 1 &&
    bordes >= 0

  const puntosIniciales = datosValidos
    ? puntos * anchoDeseado / anchoMuestra
    : 0

  const vueltasIniciales = datosValidos
    ? vueltas * altoDeseado / altoMuestra
    : 0

  const puntosParaMotivo = Math.max(
    0,
    Math.round((puntosIniciales - bordes) / repeticion)
  )

  const puntosAjustados =
    puntosParaMotivo * repeticion + bordes

  const vueltasAjustadas = Math.ceil(vueltasIniciales)

  return (
    <div className="calculator">
      <h2>Calculadora de puntos y vueltas</h2>

      <label>Tipo de tejido</label>
      <select value={tipo} onChange={e => setTipo(e.target.value)}>
        <option value="crochet">Crochet</option>
        <option value="dos agujas">Dos agujas</option>
      </select>

      <label>Número de aguja o ganchillo (mm)</label>
      <input type="number" min="0.1" step="0.25"
        value={aguja}
        onChange={e => setAguja(Number(e.target.value))} />

      <h3>Mi muestra</h3>

      <label>Puntos de la muestra</label>
      <input type="number" min="1" value={puntos}
        onChange={e => setPuntos(Number(e.target.value))} />

      <label>Ancho de la muestra (cm)</label>
      <input type="number" min="0.1" step="0.1"
        value={anchoMuestra}
        onChange={e => setAnchoMuestra(Number(e.target.value))} />

      <label>Vueltas de la muestra</label>
      <input type="number" min="1" value={vueltas}
        onChange={e => setVueltas(Number(e.target.value))} />

      <label>Alto de la muestra (cm)</label>
      <input type="number" min="0.1" step="0.1"
        value={altoMuestra}
        onChange={e => setAltoMuestra(Number(e.target.value))} />

      <h3>Medidas deseadas</h3>

      <label>Ancho deseado (cm)</label>
      <input type="number" min="0.1" step="0.1"
        value={anchoDeseado}
        onChange={e => setAnchoDeseado(Number(e.target.value))} />

      <label>Alto deseado (cm)</label>
      <input type="number" min="0.1" step="0.1"
        value={altoDeseado}
        onChange={e => setAltoDeseado(Number(e.target.value))} />

      <h3>Adaptar al dibujo</h3>

      <label>Repetición del motivo (puntos)</label>
      <input type="number" min="1" step="1"
        value={repeticion}
        onChange={e => setRepeticion(Number(e.target.value))} />

      <label>Puntos adicionales de borde</label>
      <input type="number" min="0" step="1"
        value={bordes}
        onChange={e => setBordes(Number(e.target.value))} />

      <div className="results">
        <h3>Resultado de tu tejido</h3>

        {datosValidos ? (
          <>
            <p>Tipo: {tipo}</p>
            <p>Aguja: {aguja} mm</p>

            <p>Resultado sin ajustar: {puntosIniciales.toFixed(1)} puntos</p>

            <strong>{puntosAjustados} puntos</strong>
            <strong>{vueltasAjustadas} vueltas</strong>

            <p>
              Motivo: {puntosParaMotivo} repeticiones de {repeticion} puntos
              + {bordes} puntos de borde.
            </p>
          </>
        ) : (
          <p>Introduce valores válidos en todos los campos.</p>
        )}

        <p>
          El ajuste es orientativo: comprueba que los puntos de borde
          y las repeticiones correspondan realmente a tu patrón.
        </p>
      </div>
    </div>
  )
}

export default Calculadora
