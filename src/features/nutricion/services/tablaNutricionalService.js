import { tablaNutricionalSeed } from '../data/tablaNutricionalSeed'

export const tablaNutricionalService = {
  async obtenerTablaNutricional() {
    return structuredClone(tablaNutricionalSeed)
  },
}
