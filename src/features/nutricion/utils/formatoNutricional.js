const formatoNumero = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 })

export const GRAMOS_MINIMOS = 10
export const GRAMOS_MAXIMOS = 1000

export function formatearNumero(valor) {
  return formatoNumero.format(valor)
}

export function formatearCantidad(valor, unidad) {
  return `${formatearNumero(valor)} ${unidad}`
}

export function calcularPorcentajeDiario(valor, valorDiario) {
  return valorDiario ? Math.round((valor / valorDiario) * 100) : null
}

export function validarGramos(texto) {
  if (texto.trim() === '') return 'Escribe los gramos de la porción.'
  const gramos = Number(texto)
  if (!Number.isInteger(gramos)) return 'Usa un número entero, sin decimales.'
  if (gramos < GRAMOS_MINIMOS || gramos > GRAMOS_MAXIMOS) {
    return `Debe estar entre ${GRAMOS_MINIMOS} y ${GRAMOS_MAXIMOS} g.`
  }
  return ''
}

export function calcularDistribucion(nutrientes) {
  const buscarValor = (id) => nutrientes.find((nutriente) => nutriente.id === id)?.valor ?? 0
  const macros = [
    { id: 'proteinas', nombre: 'Proteínas', kcal: buscarValor('proteinas') * 4 },
    { id: 'carbohidratos', nombre: 'Carbohidratos', kcal: buscarValor('carbohidratos') * 4 },
    { id: 'grasas', nombre: 'Grasas', kcal: buscarValor('grasa-total') * 9 },
  ]
  const total = macros.reduce((suma, macro) => suma + macro.kcal, 0)
  if (total === 0) return []

  const proteinas = Math.round((macros[0].kcal / total) * 100)
  const carbohidratos = Math.round((macros[1].kcal / total) * 100)
  const porcentajes = [proteinas, carbohidratos, 100 - proteinas - carbohidratos]
  return macros.map(({ id, nombre }, indice) => ({ id, nombre, porcentaje: porcentajes[indice] }))
}
