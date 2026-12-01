let qtdAnos = Number(prompt("Quantos anos você tem?"));
let qtdMeses = Number(prompt("E quantos meses?"));
let qtdDias = Number(prompt("E quantos dias?"));

let somaDias = (qtdAnos * 365) + (qtdMeses * 30) + qtdDias;

alert("Sua idade total em dias é: " + somaDias);
