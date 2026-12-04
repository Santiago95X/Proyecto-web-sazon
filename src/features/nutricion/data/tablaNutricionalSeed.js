export const tablaNutricionalSeed = {
  porcion: { descripcion: '1 unidad', gramos: 100 },
  opcionesPorcion: [
    { id: 'media', etiqueta: '½ porción', gramos: 50 },
    { id: 'una', etiqueta: '1 porción', gramos: 100 },
    { id: 'doble', etiqueta: '2 porciones', gramos: 200 },
  ],
  energia: { valor: 250, unidad: 'kcal', valorDiario: 2000 },
  nutrientes: [
    { id: 'grasa-total', nombre: 'Grasa total', valor: 10.2, unidad: 'g', valorDiario: 78 },
    { id: 'sodio', nombre: 'Sodio', valor: 450, unidad: 'mg', valorDiario: 2300 },
    { id: 'carbohidratos', nombre: 'Carbohidratos totales', valor: 30, unidad: 'g', valorDiario: 275 },
    { id: 'proteinas', nombre: 'Proteínas', valor: 15.5, unidad: 'g', valorDiario: 50 },
  ],
}
