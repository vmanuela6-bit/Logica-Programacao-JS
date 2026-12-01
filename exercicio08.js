let totalPessoas = Number(prompt("Digite o número total de eleitores:"));
let votosBrancos = Number(prompt("Digite a quantidade de votos brancos:"));
let votosNulos = Number(prompt("Digite a quantidade de votos nulos:"));
let votosValidos = Number(prompt("Digite a quantidade de votos válidos:"));

let percBrancos = (votosBrancos * 100) / totalPessoas;
let percNulos = (votosNulos * 100) / totalPessoas;
let percValidos = (votosValidos * 100) / totalPessoas;

alert("Brancos: " + percBrancos.toFixed(1) + "%\nNulos: " + percNulos.toFixed(1) + "%\nValidos: " + percValidos.toFixed(1) + "%");
