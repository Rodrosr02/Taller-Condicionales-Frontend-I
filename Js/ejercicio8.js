function ejercicio8() {
  let edad = parseInt(prompt("Ingrese la edad del paciente:"));
  let dias = parseInt(prompt("Ingrese los días de hospitalización:"));

  let costoDia;
  let recargoPorcentaje;

  if (edad <= 10) {
      if (dias <= 1) { costoDia = 20000; recargoPorcentaje = 0; }
        else if (dias >= 2 && dias <= 4) { costoDia = 30000; recargoPorcentaje = 0; }
        else if (dias >= 5 && dias <= 7) { costoDia = 25000; recargoPorcentaje = 5; }
        else { costoDia = 15000; recargoPorcentaje = 10; }
      } else if (edad >= 11 && edad <= 17) {
          if (dias <= 1) { costoDia = 20000; recargoPorcentaje = 0; }
          else if (dias >= 2 && dias <= 4) { costoDia = 30000; recargoPorcentaje = 0; }
          else if (dias >= 5 && dias <= 7) { costoDia = 25000; recargoPorcentaje = 0; }
          else { costoDia = 15000; recargoPorcentaje = 10; }
        } else if (edad >= 18 && edad <= 49) {
            if (dias <= 1) { costoDia = 20000; recargoPorcentaje = 0; }
            else if (dias >= 2 && dias <= 4) { costoDia = 30000; recargoPorcentaje = 0; }
            else if (dias >= 5 && dias <= 7) { costoDia = 25000; recargoPorcentaje = 0; }
            else { costoDia = 15000; recargoPorcentaje = 15; }
          } else { // 50 o más
              if (dias <= 1) { costoDia = 20000; recargoPorcentaje = 0; }
              else if (dias >= 2 && dias <= 4) { costoDia = 30000; recargoPorcentaje = 15; }
              else if (dias >= 5 && dias <= 7) { costoDia = 25000; recargoPorcentaje = 15; }
              else { costoDia = 15000; recargoPorcentaje = 20; }
            }

  let subtotal = (dias <= 1) ? costoDia : costoDia * dias;
  let recargoValor = subtotal * (recargoPorcentaje / 100);
  let totalPagar = subtotal + recargoValor;

  alert(
    "Días de hospitalización: " + dias +
    "\nValor día según edad: $" + costoDia.toLocaleString() +
    "\nSubtotal: $" + subtotal.toLocaleString() +
    "\nRecargo (" + recargoPorcentaje + "%): $" + recargoValor.toLocaleString() +
    "\nTotal a pagar: $" + totalPagar.toLocaleString()
  );
}
