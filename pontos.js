import entradaDados from 'readline-sync';

let pontos = entradaDados.questionInt('Quantos pontos voce marcou no jogo? ');

console.log("Pós-decremento:", pontos--); // mostra antes
console.log("Valor atual:", pontos);

console.log("Pré-decremento:", --pontos); // decrementa antes
console.log("Valor final:", pontos);