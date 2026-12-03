import styles from './NutricionPage.module.css'

// Asignación de HU del equipo de nutrición:
// SP — HU 4.1.1
// SP — HU 4.1.2
// SP — HU 4.1.3
// JCVE — HU 4.2.1
// JCVE — HU 4.2.2
// JCVE — HU 4.2.3
// JMBG — HU 4.3.1
// JMBG — HU 4.3.2
// JMBG — HU 4.3.3
// JDCB — HU 4.4.1
// JDCB — HU 4.4.2
// JDCB — HU 4.4.3
// JDVM — HU 4.5.1
// JDVM — HU 4.5.2
// JDVM — HU 4.5.3
function NutricionPage() {
  return (
    <section className={styles.module}>
      <h1>Nutrición y Perfiles</h1>
      <p>Configura preferencias alimentarias y consulta recomendaciones orientadas a bienestar.</p>
      <article className={styles.placeholderCard}>Placeholder del módulo nutricional (en construcción).</article>
    </section>
  )
}

export default NutricionPage
