function ejercicio3() {
  let dia = parseInt(prompt("Ingrese un número del 1 al 7:"));
  let nombreDia;

  switch (dia) {
      case 1: nombreDia = "Lunes"; break;
      case 2: nombreDia = "Martes"; break;
      case 3: nombreDia = "Miércoles"; break;
      case 4: nombreDia = "Jueves"; break;
      case 5: nombreDia = "Viernes"; break;
      case 6: nombreDia = "Sábado"; break;
      case 7: nombreDia = "Domingo"; break;
      default: nombreDia = "Número inválido, debe estar entre 1 y 7";
  }

  alert("El día correspondiente es: " + nombreDia);
}
