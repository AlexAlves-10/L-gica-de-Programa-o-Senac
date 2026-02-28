let prompt = require("prompt-sync")()

// Aula 04: Atividade de revisão

// 1 - ALUGUEL DE CARROS

let dias = prompt("Qual a quantidade de dias percorridos: ")
dias = parseInt(dias)

let km_percorrido = prompt("Qual a quantidade de km percorrido: ")
km_percorrido = parseFloat(km_percorrido)

let calculo_dias = dias * 60.50 // Usar ponto para separar casas decimais

let calculo_km = km_percorrido * 0.15

let total = calculo_dias + calculo_km // Sempre guardar o cálculo em uma variável

console.log("O preço a pagar é: "+total)


// ATIVIDADE DO ANTECESSOR E SUCESSOR

let qualquer = prompt("Digite um número:")
qualquer = parseInt(qualquer)

let sucessor = qualquer + 1
let antecessor = qualquer - 1


console.log("O sucessor é "+sucessor+"E o antecessor é "+ antecessor)


//ATIVIDADE DO REAJUSTE SALARIAL

let salario = parseFloat(prompt("Digite o seu salário:R$ "))
let aumento = salario * 0.15
let valor = salario + aumento

console.log("O seu salário com o aumento fica:R$ "+valor)