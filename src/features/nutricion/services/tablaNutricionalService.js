import { tablaNutricionalSeed } from '../data/tablaNutricionalSeed'

const CLAVE_PORCION = 'sazon.nutricion.porcion'

export const tablaNutricionalService = {
  async obtenerTablaNutricional() {
    return structuredClone(tablaNutricionalSeed)
  },

  leerPorcionGuardada() {
    try {
      const porcion = JSON.parse(sessionStorage.getItem(CLAVE_PORCION))
      const esValida = typeof porcion?.porcionId === 'string' && Number.isInteger(porcion.gramos) && porcion.gramos > 0
      return esValida ? porcion : null
    } catch {
      return null
    }
  },

  guardarPorcion(porcion) {
    sessionStorage.setItem(CLAVE_PORCION, JSON.stringify(porcion))
    return porcion
  },

  quitarPorcion() {
    sessionStorage.removeItem(CLAVE_PORCION)
  },
}
