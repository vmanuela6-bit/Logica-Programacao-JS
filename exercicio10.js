let precoFabrica = Number(prompt("Digite o custo de fábrica do carro:"));

let parteDistribuidor = precoFabrica * 0.28;
let parteImpostos = precoFabrica * 0.45;
let precoConsumidor = precoFabrica + parteDistribuidor + parteImpostos;

alert("O custo final ao consumidor é: R$ " + precoConsumidor.toFixed(2));
