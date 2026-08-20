function ejercicio5() {
  let Product1 = parseFloat(prompt("Valor del producto 1:"));
  let Product2 = parseFloat(prompt("Valor del producto 2:"));
  let Product3 = parseFloat(prompt("Valor del producto 3:"));

  let total = Product1 + Product2 + Product3;

  let formaPago = prompt(
      "Forma de pago (escriba: efectivo, cupón o crédito):"
  ).toLowerCase().trim();

  let totalPagar;

  if (formaPago === "efectivo") {
        totalPagar = total;
    } else if (formaPago === "cupón" || formaPago === "cupon") {
        totalPagar = total - (total * 0.03); // 3% de descuento
    } else if (formaPago === "crédito" || formaPago === "credito") {
        totalPagar = total + (total * 0.05); // 5% de recargo
    } else {
      alert("Forma de pago no válida");
      return;
    }

  alert(
    "Valor total de la compra: $" + total.toFixed(2) +
    "\nForma de pago: " + formaPago +
    "\nTotal a pagar: $" + totalPagar.toFixed(2)
  );
}
