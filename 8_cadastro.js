let prompt = require("prompt-sync")()

// Crie um programa que pergunte o nome e a idade da pessoa
// Se a pessoa tiver mais do que 18 anos adicione ela na lista
// No final do programa, mostre a lista completa

let lista_nomes = [];

while (true) {
    let nome = prompt("Digite seu nome: ");
    let idade = parseInt(prompt("Digite sua idade: "));

    if (idade >= 18) {
        lista_nomes.push(nome);
        console.log("Lista completa: " + lista_nomes.join(", "));
    } else {
        console.log("Você não tem idade suficiente !!!");
    }

    if (lista_nomes.length === 5) {
        break;
    }
}
