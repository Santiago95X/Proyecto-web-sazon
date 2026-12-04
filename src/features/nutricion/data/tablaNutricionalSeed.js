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
    { id: 'grasa-saturada', nombre: 'Grasa saturada', valor: 3.1, unidad: 'g', valorDiario: 20, esDetalle: true },
    { id: 'grasa-trans', nombre: 'Grasa trans', valor: 0, unidad: 'g', valorDiario: null, esDetalle: true },
    { id: 'colesterol', nombre: 'Colesterol', valor: 25, unidad: 'mg', valorDiario: 300 },
    { id: 'sodio', nombre: 'Sodio', valor: 450, unidad: 'mg', valorDiario: 2300 },
    { id: 'carbohidratos', nombre: 'Carbohidratos totales', valor: 30, unidad: 'g', valorDiario: 275 },
    { id: 'fibra', nombre: 'Fibra dietaria', valor: 2.5, unidad: 'g', valorDiario: 28, esDetalle: true },
    { id: 'azucares', nombre: 'Azúcares totales', valor: 8, unidad: 'g', valorDiario: null, esDetalle: true },
    { id: 'azucares-anadidos', nombre: 'Azúcares añadidos', valor: 5, unidad: 'g', valorDiario: 50, esDetalle: true },
    { id: 'proteinas', nombre: 'Proteínas', valor: 15.5, unidad: 'g', valorDiario: 50 },
  ],
  micronutrientes: [
    { id: 'calcio', nombre: 'Calcio', valor: 120, unidad: 'mg', valorDiario: 1300 },
    { id: 'hierro', nombre: 'Hierro', valor: 1.8, unidad: 'mg', valorDiario: 18 },
    { id: 'potasio', nombre: 'Potasio', valor: 280, unidad: 'mg', valorDiario: 4700 },
  ],
  alergenos: ['Gluten', 'Leche'],
}
