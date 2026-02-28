let prompt = require("prompt-sync")()

console.log("--- Cadastro de produtos ---")
let nome = prompt("Digite o nome do produto: ")
let quantidade = prompt("Digite a quantidade: ")
quantidade = parseInt(quantidade)

let preco = prompt("Digite o preço: R$")
preco = parseFloat(preco)

let venda_total = quantidade * preco
console.log("\nO total das vendas será: "+venda_total)

let desconto = prompt("\nInforme o desconto á vista: % ")
desconto = parseFloat(desconto)

let total_desconto = venda_total - (desconto/100 * venda_total)

console.log("\nO total das vendas com desconto será: "+total_desconto)