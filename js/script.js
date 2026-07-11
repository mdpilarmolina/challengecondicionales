/*1. Número positivo o negativo: Escribir un programa que determine si un número ingresado por el usuario es 
positivo, negativo o cero. */
let numero = parseFloat(prompt("Por favor, ingresa un número:"));
if (isNaN(numero)) {
  console.log("Lo que ingresaste no es un número válido.");
} else {
  if (numero > 0) {
    console.log("El número " + numero + " es positivo.");
  } else if (numero < 0) {
    console.log("El número " + numero + " es negativo.");
  } else {
    console.log("El número es cero.");
  }
}
//2. Edad para votar: Solicitar la edad del usuario y mostrar si puede votar
let edad = parseInt(prompt("Por favor, ingresa tu edad:"));

if (isNaN(edad) || edad < 0) {
  console.log("Por favor, ingresa una edad válida.");
} else {
  if (edad >= 18) {
    console.log("Tienes " + edad + " años. ¡Ya puedes votar!");
  } else {
    console.log(
      "Tienes " + edad + " años. Aún no tienes la edad mínima para votar.",
    );
  }
}
//3. Número par o impar: Comprobar si el número ingresado es par o impar.
let num = parseInt(prompt("Por favor, ingresa un número entero:"));

if (isNaN(num)) {
  console.log("Eso no parece ser un número válido.");
} else {
  if (num % 2 === 0) {
    console.log("El número " + num + " es PAR.");
  } else {
    console.log("El número " + num + " es IMPAR.");
  }
}

/*4. Contraseña segura 
Comparar una contraseña ingresada con una contraseña guardada. Mostrar 
mensaje si coinciden o no.*/

//5. Mayor de tres números: Pedir tres números al usuario y mostrar cuál es el mayor.
let num1 = parseFloat(prompt("Ingresa el primer numero"));
let num2 = parseFloat(prompt("Ingrese el segundo numero"));
let num3 = parseFloat(prompt("Ingrese el tercer numero"));

if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
  console.log("Por favor ingrese tres numeros validos");
} else {
  if (num1 >= num2 && num1 >= num3) {
    console.log("El numero mayor es el primero: " + num1);
  } else if (num2 >= num1 && num2 >= num3) {
    console.log("El numero mayor es el segundo " + num2);
  } else {
    console.log("El numero  mayor es el tercero " + num3);
  }
}
/*6. Calculadora básica 
Usar if...else para realizar suma, resta, multiplicación o división según la 
opción elegida. */
//7. Año bisiesto: Solicitar un año y comprobar si es bisiesto.
/*8. Clasificación de calificaciones: 
Pedir una calificación numérica (0-10) y mostrar la nota correspondiente 
(Aprobado, Reprobado, Excelente). */
let nota = parseInt(prompt("Ingrese su calificacion (0-10): "));
nota = Number;
if (nota < 0 || nota > 10) {
  console.log("Calificacion invalida");
} else if (nota >= 9) {
  console.log("Excelente");
} else if (nota >=6) {
   console.log("Aprobado") 
} else {
   console.log("Reprobado") 
}
//9. Precio con descuento: Si el monto de la compra supera $100, aplicar un 10% de descuento.
/*10. Verificar acceso: Solicitar nombre de usuario y contraseña. Verificar si ambos coinciden con 
valores predefinidos. */

/*-----------------------------------------------------------
Ejercicios Intermedios con Condicionales en JavaScript 
------------------------------------------------------------*/

//1. Clasificador de edades: Dado un número, mostrar si es un niño, adolescente, adulto o adulto mayor.
//2. Validar fecha: Comprobar si una fecha (día, mes, año) ingresada por el usuario es válida.
/*3. Verificación de acceso por roles Solicitar nombre de usuario y rol. Permitir o denegar acceso dependiendo si 
es "admin", "editor" o "invitado". */
/*4. Impuestos según ingreso 
○ Calcular el impuesto a pagar según rangos de ingreso (ej. menos de 
R$1.000, entre R$1.000 y R$5.000, más de R$5.000). */
/*5. Conversión de temperatura: Si se elige °C o °F, convertir entre ambas y verificar si la temperatura es 
normal, fiebre o hipotermia. */
/*6. Juego de adivinanza 
○ Generar un número aleatorio entre 1 y 10, y verificar si el número ingresado 
por el usuario es mayor, menor o igual. */
/*7. Evaluar contraseña 
○ Verificar si una contraseña tiene al menos 8 caracteres, incluye mayúsculas, 
números y símbolos. */
//8. Calculo de tarifa por distancia: Solicitar distancia en km y calcular el precio de envío según tramos de distancia.
/*9. Clasificación de películas 
○ Mostrar si un usuario puede ver una película según su edad y clasificación 
(Ej: +13, +18). */
/*10. Simulación de semáforo 
○ Según color ingresado ("rojo", "amarillo", "verde"), mostrar acción 
correspondiente: detenerse, precaución o avanzar.*/
