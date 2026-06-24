// EJERCICIO 1 -- Mostrar los numeros del 1 al 10 en consola
function ejercicio1() {

  let salida = "";

  for (let i = 1; i <= 10; i++) {
    console.log(i);         // se ve en la consola del navegador (F12)
    salida += i + "\n";     // también lo mostramos en la pantalla
  }

  mostrar("res1", salida);
}


// ============================================
//  EJERCICIO 2 — Sumatoria simple
// ============================================

function ejercicio2() {

  // Usamos una variable acumuladora para ir guardando la suma
  let suma = 0;

  for (let i = 1; i <= 50; i++) {
    suma = suma + i;   // también se puede escribir como: suma += i
  }

  console.log("La suma de los primeros 50 números naturales es:", suma);

  mostrar("res2", "La suma de los primeros 50 números naturales es: " + suma);
}


// ============================================
//  Función auxiliar para mostrar resultado
//  en la pantalla (no es parte del ejercicio)
// ============================================

function mostrar(id, texto) {
  const div = document.getElementById(id);
  div.textContent = texto;
  div.classList.add("visible");
}