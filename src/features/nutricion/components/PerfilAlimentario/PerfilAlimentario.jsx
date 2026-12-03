import styles from './PerfilAlimentario.module.css'

const restriccionesDeEjemplo = [
  { nombre: 'Sin lactosa', activa: true },
  { nombre: 'Vegetariano', activa: false },
  { nombre: 'Bajo en sodio', activa: true },
  { nombre: 'Sin gluten', activa: false },
]

export default function PerfilAlimentario() {
  return (
    <section className={styles.perfil} aria-labelledby="titulo-perfil-alimentario">
      <h2 id="titulo-perfil-alimentario">Mis preferencias alimentarias</h2>

      <ul className={styles.listaChips} role="list">
        {restriccionesDeEjemplo.map(({ nombre, activa }) => (
          <li
            key={nombre}
            className={`${styles['nutricion-perfil-chip']} ${activa ? styles.activo : ''}`}
          >
            {nombre} · {activa ? 'Activa' : 'Inactiva'}
          </li>
        ))}
      </ul>
    </section>
  )
}
