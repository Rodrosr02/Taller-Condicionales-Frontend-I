function ejercicio7() {
  let dia = parseInt(prompt("Día de nacimiento:"));
  let mes = parseInt(prompt("Mes de nacimiento:"));
  let año = parseInt(prompt("Año de nacimiento:"));

  let fechaNacimiento = new Date(año, mes - 1, dia);
  let hoy = new Date();

  let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
  let mesActual = hoy.getMonth() - fechaNacimiento.getMonth();

  if (mesActual < 0 || (mesActual === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
    edad--;
  }

  alert("La persona tiene actualmente " + edad + " años.");
}
