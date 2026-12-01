let notaProva1 = Number(prompt("Digite a primeira nota:"));
let notaProva2 = Number(prompt("Digite a segunda nota:"));
let notaProva3 = Number(prompt("Digite a terceira nota:"));

let mediaAluno = (notaProva1 * 2 + notaProva2 * 3 + notaProva3 * 5) / 10;

alert("A média final do aluno é: " + mediaAluno.toFixed(1));
