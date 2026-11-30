let num = Number(prompt("Digite um número para ver a tabuada:"));
let cont = 1;

while (cont <= 10) {
  console.log(num + " x " + cont + " = " + (num * cont));
  cont++;
}
alert("Tabuada gerada! Veja no console (F12).");
