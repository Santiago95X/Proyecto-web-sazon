import { calcularPorcentajeDiario, formatearNumero } from '../../utils/formatoNutricional'
import DistribucionEnergia from './DistribucionEnergia'
import FilaNutriente from './FilaNutriente'
import styles from './TablaNutricional.module.css'

export default function DetalleNutricional({ porcion, energia, nutrientes = [] }) {
  return (
    <>
      <div className={styles.encabezado}>
        <span className={styles.secundario}>
          Porción: {porcion.descripcion} ({porcion.gramos} g)
        </span>
        <span className={styles.energia}>
          <strong className={styles.energiaValor}>{formatearNumero(energia.valor)}</strong> {energia.unidad} ·{' '}
          {calcularPorcentajeDiario(energia.valor, energia.valorDiario)}% VD
        </span>
      </div>

      <DistribucionEnergia nutrientes={nutrientes} />

      <table className={styles.tabla}>
        <caption className={styles.oculto}>Valores nutricionales por porción</caption>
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
          {nutrientes.map(({ id, ...nutriente }) => (
            <FilaNutriente key={id} {...nutriente} />
          ))}
        </tbody>
      </table>

      <small className={styles.secundario}>
        * Porcentaje del valor diario para una dieta de {formatearNumero(energia.valorDiario)} kcal.
      </small>
    </>
  )
}
