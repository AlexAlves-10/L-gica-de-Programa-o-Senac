// Aula 03: Input para entrada de dados

let prompt = require("prompt-sync")()

console.log("Olá, bom dia")
let nome = prompt("Digite o seu nome: ")
let sobrenome = prompt("Digite o seu sobrenome: ")

let nome_completo = nome+ " "+sobrenome

console.log("Seja bem vindo(a) "+nome_completo)