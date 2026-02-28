let prompt = require("prompt-sync")()

// Aula 04: Condições

console.log("Olá, bem vindo ao DETRAN!")
let idade = parseInt(prompt("Digite sua idade: ") )

// maior >
// menor <
// igual ==
// Maior ou igual >=
// Menor ou igual <=
// Diferente !=

if( idade >= 18 ) {
console.log("Você já pode tirar a CNH!")
} else{
    console.log("Você ainda não tem idade para tirar CNH!")
}

console.log("Fim do sistema.")

