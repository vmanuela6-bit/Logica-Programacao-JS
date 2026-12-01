let carrosVendidos = Number(prompt("Quantos carros foram vendidos?"));
let totalVendas = Number(prompt("Qual foi o valor total das vendas?"));
let salarioFixo = Number(prompt("Qual é o salário fixo?"));
let comissaoPorCarro = Number(prompt("Qual o valor ganho por carro vendido?"));

let ganhoCarros = carrosVendidos * comissaoPorCarro;
let ganhoVendas = totalVendas * 0.05;
let pagamentoFinal = salarioFixo + ganhoCarros + ganhoVendas;

alert("O salário final do vendedor é: R$ " + pagamentoFinal.toFixed(2));
