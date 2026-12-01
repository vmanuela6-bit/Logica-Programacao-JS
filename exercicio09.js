let salarioAtual = Number(prompt("Digite o salário atual do funcionário:"));
let taxaAumento = Number(prompt("Digite o percentual de reajuste (%):"));

let valorAumento = salarioAtual * (taxaAumento / 100);
let salarioNovo = salarioAtual + valorAumento;

alert("O novo salário é: R$ " + salarioNovo.toFixed(2));
