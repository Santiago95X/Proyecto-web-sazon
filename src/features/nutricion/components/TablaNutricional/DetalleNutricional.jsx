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
    <>
      <div className={styles.encabezado}>
        <span className={styles.secundario}>
          Porción base: {porcion.descripcion} ({porcion.gramos} g)
        </span>
        <span className={styles.energia} aria-live="polite">
          <strong className={styles.energiaValor}>{formatearNumero(calorias)}</strong> {energia.unidad} ·{' '}
          {calcularPorcentajeDiario(calorias, energia.valorDiario)}% VD
        </span>
      </div>

      <SelectorPorcion
        opciones={opcionesPorcion}
        porcionId={seleccion.porcionId}
        textoGramos={seleccion.textoGramos}
        errorGramos={errorGramos}
        onCambiarPorcion={seleccion.cambiarPorcion}
        onCambiarGramos={seleccion.cambiarGramos}
      />

      <DistribucionEnergia nutrientes={nutrientes} />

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
              <th scope="rowgroup" colSpan={3}>
                <button
                  type="button"
                  className={styles.desplegar}
                  aria-expanded={verMicronutrientes}
                  onClick={() => setVerMicronutrientes((visible) => !visible)}
                >
                  <span>Vitaminas y minerales</span>
                  <span>{verMicronutrientes ? 'Ocultar' : `Ver ${micronutrientes.length}`}</span>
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

      {alergenos.length > 0 && (
        <div className={styles.alergenos}>
          <strong>Contiene:</strong>
          <ul role="list">
            {alergenos.map((alergeno) => (
              <li key={alergeno}>{alergeno}</li>
            ))}
          </ul>
        </div>
      )}

      <button
        type="button"
        className={styles.boton}
        aria-pressed={estaGuardada}
        disabled={Boolean(errorGramos)}
        onClick={seleccion.alternarGuardada}
      >
        {estaGuardada ? '✓ Porción guardada · Quitar' : 'Guardar esta porción'}
      </button>

      <small className={styles.secundario}>
        * Porcentaje del valor diario para una dieta de {formatearNumero(energia.valorDiario)} kcal.
      </small>
    </>
  )
}
