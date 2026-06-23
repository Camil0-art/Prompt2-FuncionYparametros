// src/index.js
// Punto de entrada de la aplicación: solicita las notas al usuario de forma
// interactiva por consola, calcula el promedio y muestra el estado final.

import readlineSync from "readline-sync";
import { calcularPromedio, obtenerEstado, NOTA_MINIMA, NOTA_MAXIMA } from "./calculadora.js";

/**
 * Solicita una nota numérica al usuario, validando que sea un valor correcto
 * dentro del rango permitido. Vuelve a preguntar si la entrada es inválida.
 * @param {string} etiqueta - Texto descriptivo de la nota a solicitar.
 * @returns {number} Nota ingresada por el usuario.
 */
function pedirNota(etiqueta) {
  let notaValida = false;
  let nota;

  while (!notaValida) {
    const entrada = readlineSync.question(
      `Ingrese ${etiqueta} (${NOTA_MINIMA} - ${NOTA_MAXIMA}): `
    );
    const valor = Number(entrada);

    const esNumero = !Number.isNaN(valor) && entrada.trim() !== "";
    const enRango = esNumero && valor >= NOTA_MINIMA && valor <= NOTA_MAXIMA;

    if (enRango) {
      nota = valor;
      notaValida = true;
    } else {
      console.log(`⚠️  Entrada inválida. Debe ser un número entre ${NOTA_MINIMA} y ${NOTA_MAXIMA}.\n`);
    }
  }

  return nota;
}

/**
 * Función principal que orquesta la captura de notas, el cálculo del
 * promedio y la presentación del resultado final.
 */
function main() {
  console.log("=== Cálculo de Promedio de Notas ===\n");

  const nota1 = pedirNota("la primera nota");
  const nota2 = pedirNota("la segunda nota");
  const nota3 = pedirNota("la tercera nota");

  try {
    const promedio = calcularPromedio(nota1, nota2, nota3);
    const estado = obtenerEstado(promedio);

    console.log("\n--- Resultado ---");
    console.log(`Notas ingresadas: ${nota1}, ${nota2}, ${nota3}`);
    console.log(`Promedio: ${promedio}`);
    console.log(`Estado: ${estado}`);
  } catch (error) {
    console.error(`\n❌ Error: ${error.message}`);
  }
}

main();
