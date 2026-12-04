import { useState } from 'react'
import { usePorcionNutricional } from '../../hooks/usePorcionNutricional'
import { calcularPorcentajeDiario, formatearNumero } from '../../utils/formatoNutricional'
import DistribucionEnergia from './DistribucionEnergia'
import FilaNutriente from './FilaNutriente'
import SelectorPorcion from './SelectorPorcion'
import styles from './TablaNutricional.module.css'

export default function DetalleNutricional({
  porcion,
  opcionesPorcion = [],
  energia,
  nutrientes = [],
  micronutrientes = [],
  alergenos = [],
}) {
  const [verMicronutrientes, setVerMicronutrientes] = useState(false)
  const seleccion = usePorcionNutricional(porcion, opcionesPorcion)
  const { factor, gramos, errorGramos, estaGuardada } = seleccion
  const calorias = energia.valor * factor

  return (
    <div className={styles.contenido}>
      <div className={styles.resumen}>
        <div className={styles.calorias} aria-live="polite">
          <span>Calorías en {formatearNumero(gramos)} g</span>
          <span className={styles.caloriasValor}>
            <strong>{formatearNumero(calorias)}</strong> {energia.unidad}
          </span>
          <span>{calcularPorcentajeDiario(calorias, energia.valorDiario)}% del valor diario</span>
        </div>

        <SelectorPorcion
          opciones={opcionesPorcion}
          porcionId={seleccion.porcionId}
          textoGramos={seleccion.textoGramos}
          errorGramos={errorGramos}
          onCambiarPorcion={seleccion.cambiarPorcion}
          onCambiarGramos={seleccion.cambiarGramos}
        />

        <button
          type="button"
          className={`${styles.boton} ${estaGuardada ? styles.botonGuardado : ''}`}
          aria-pressed={estaGuardada}
          disabled={Boolean(errorGramos)}
          onClick={seleccion.alternarGuardada}
        >
          {estaGuardada ? '✓ Porción guardada · Quitar' : 'Guardar esta porción'}
        </button>

        <DistribucionEnergia nutrientes={nutrientes} />

        {alergenos.length > 0 && (
          <div className={styles.alergenos}>
            <h3 className={styles.subtitulo}>Contiene</h3>
            <ul role="list">
              {alergenos.map((alergeno) => (
                <li key={alergeno}>
                  <span aria-hidden="true">⚠ </span>
                  {alergeno}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className={styles.valores}>
        <table className={styles.tabla}>
          <caption className={styles.oculto}>Valores nutricionales para {gramos} g</caption>
          <thead>
            <tr>
              <th scope="col">Nutriente</th>
              <th scope="col" className={styles.numero}>
                Cantidad
              </th>
              <th scope="col" className={styles.numero}>
                % VD*
              </th>
            </tr>
          </thead>
          <tbody>
            {nutrientes.map(({ id, valor, ...nutriente }) => (
              <FilaNutriente key={id} {...nutriente} valor={valor * factor} />
            ))}
          </tbody>
          {micronutrientes.length > 0 && (
            <tbody>
              <tr>
                <th scope="rowgroup" colSpan={3} className={styles.grupo}>
                  <button
                    type="button"
                    className={styles.desplegar}
                    aria-expanded={verMicronutrientes}
                    onClick={() => setVerMicronutrientes((visible) => !visible)}
                  >
                    <span>Vitaminas y minerales</span>
                    <span>{verMicronutrientes ? 'Ocultar ▴' : `Ver ${micronutrientes.length} ▾`}</span>
                  </button>
                </th>
              </tr>
              {verMicronutrientes &&
                micronutrientes.map(({ id, valor, ...nutriente }) => (
                  <FilaNutriente key={id} {...nutriente} valor={valor * factor} />
                ))}
            </tbody>
          )}
        </table>

        <small className={styles.nota}>
          * Porcentaje del valor diario para una dieta de {formatearNumero(energia.valorDiario)} kcal. Porción base:{' '}
          {porcion.descripcion} ({porcion.gramos} g).
        </small>
      </div>
    </div>
  )
}
