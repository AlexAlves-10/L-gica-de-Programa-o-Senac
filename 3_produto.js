let prompt = require("prompt-sync")()

console.log("Bem-vindo ao sistema de estoque do Conradito's Modas\n")

console.log(" --- Cadastro de Produtos ---- ")

let produto = prompt("Insira o nome do produto: " )
let tamanho = prompt("Insira o tamanho do produto (P, M ou G) :")
let cor = prompt("Insira a cor do produto: ")

let compra = produto+ " "+ tamanho+ " "+ cor

console.log ("Produto cadastrado com sucesso!")
console.log(" --- Listagem do produto---\n")
console.log( "Produto: " +produto+ ", no tamanho "+ tamanho+ " e cor "+ cor)
