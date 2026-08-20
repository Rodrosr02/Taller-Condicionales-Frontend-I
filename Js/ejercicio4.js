function ejercicio4() {
  let edad = parseInt(prompt("Ingrese la edad:"));
  let etapa;

  if (edad < 18) {
        etapa = "Adolescente";
    } else if (edad >= 18 && edad <= 28) {
        etapa = "Adulto adolescente";
    } else if (edad >= 29 && edad <= 49) {
        etapa = "Adulto";
    } else {
        etapa = "Adulto mayor";
    }

  alert("La etapa de la persona es: " + etapa);
}
