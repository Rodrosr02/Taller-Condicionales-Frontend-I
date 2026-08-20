function ejercicio2() {
  let num1 = parseFloat(prompt("Ingrese el primer número:"));
  let num2 = parseFloat(prompt("Ingrese el segundo número:"));

  if (num1 > num2) {
        alert("El número mayor es " + num1 + " y el menor es " + num2);
    } else if (num2 > num1) {
        alert("El número mayor es " + num2 + " y el menor es " + num1);
    } else {
        alert("Ambos números son iguales: " + num1);
    }
  }
