function ejercicio1() {
  let num = parseFloat(prompt("Ingrese un número: "));

  let mensaje1 = (num % 2 === 0) ? "es PAR" : "es IMPAR";
  let mensaje2 = (num >= 0) ? "es POSITIVO" : "es NEGATIVO";

  alert("El número " + num + " " + mensaje1 + " y " + mensaje2);
}