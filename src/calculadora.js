// src/calculadora.js
// Módulo encargado de la lógica de negocio: validación de notas,
// cálculo del promedio y determinación del estado (aprobado/reprobado).

const NOTA_MINIMA = 0.0;
const NOTA_MAXIMA = 5.0;
const PROMEDIO_APROBACION = 3.0;

/**
 * Valida que una nota sea un número y esté dentro del rango permitido (0.0 a 5.0).
 * @param {number} nota - Nota a validar.
 * @param {number} indice - Posición de la nota (para mensajes de error más claros).
 * @throws {Error} Si la nota no es un número válido o está fuera de rango.
 */
function validarNota(nota, indice) {
  const esNumero = typeof nota === "number" && !Number.isNaN(nota);

  if (!esNumero) {
    throw new Error(`La nota ${indice} debe ser un número válido.`);
  }

  const dentroDelRango = nota >= NOTA_MINIMA && nota <= NOTA_MAXIMA;

  if (!dentroDelRango) {
    throw new Error(
      `La nota ${indice} (${nota}) debe estar entre ${NOTA_MINIMA} y ${NOTA_MAXIMA}.`
    );
  }
}

/**
 * Calcula el promedio de 3 notas, validando previamente cada una.
 * @param {number} nota1 - Primera nota (0.0 - 5.0).
 * @param {number} nota2 - Segunda nota (0.0 - 5.0).
 * @param {number} nota3 - Tercera nota (0.0 - 5.0).
 * @returns {number} Promedio de las tres notas.
 */
function calcularPromedio(nota1, nota2, nota3) {
  const notas = [nota1, nota2, nota3];

  notas.forEach((nota, i) => validarNota(nota, i + 1));

  const suma = notas.reduce((acumulado, nota) => acumulado + nota, 0);
  const promedio = suma / notas.length;

  return Number(promedio.toFixed(2));
}

/**
 * Determina si un promedio corresponde a un estado de aprobado o reprobado.
 * Usa operadores lógicos y condicionales (>=, &&, ternario) según lo solicitado.
 * @param {number} promedio - Promedio calculado.
 * @returns {string} "Aprobó" o "Reprobó".
 */
function obtenerEstado(promedio) {
  const esNumeroValido = typeof promedio === "number" && !Number.isNaN(promedio);
  const aprobo = esNumeroValido && promedio >= PROMEDIO_APROBACION;

  return aprobo ? "Aprobó" : "Reprobó";
}

export { calcularPromedio, obtenerEstado, NOTA_MINIMA, NOTA_MAXIMA, PROMEDIO_APROBACION };
