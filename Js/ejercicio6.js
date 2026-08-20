function ejercicio6() {
  let nota1 = parseFloat(prompt("Ingrese la nota 1:"));
  let nota2 = parseFloat(prompt("Ingrese la nota 2:"));
  let nota3 = parseFloat(prompt("Ingrese la nota 3:"));

  let promedio = (nota1 + nota2 + nota3) / 3;
  let nivel;

  if (promedio < 2.0) {
        nivel = "Malo";
    } else if (promedio < 3.0) {
        nivel = "Debe recuperar";
    } else if (promedio >= 3.0 && promedio <= 3.9) {
        nivel = "Regular";
    } else if (promedio >= 4.0 && promedio <= 4.4) {
        nivel = "Bueno";
    } else if (promedio >= 4.5 && promedio <= 5.0) {
        nivel = "Muy bueno";
    } else {
        nivel = "Promedio fuera de rango (0 - 5)";
    }

  alert("Promedio: " + promedio.toFixed(2) + "\nNivel del alumno: " + nivel);
}
