

let prompt = require("prompt-sync")()

/* Atividade do número maior
let n1 = parseInt(prompt("Digite um número: "))
let n2 = parseInt(prompt("Digite outro número: "))

if(n1 > n2){
    console.log ("O número maior é: "+n1)
}else{
   console.log ("O número maior é: "+n2)
}
*/

/* Atividade do número valido
let numero = parseInt(prompt("Digite um número MENOR do que 10: "))

if(numero < 10){
console.log("Parabéns, você digitou corretamente")
}else{
console.log("Você digitou um número inválido")
}
*/

/* Atividade Napoleão
console.log("Qual a cor do cavalo branco de Napoleão? ")
console.log("Branco")
console.log("Preto")
console.log("Azul")
console.log("Transparente")

let resposta = prompt("Digite sua resposta: ")

if( resposta == "Azul"){
    console.log("Parabéns você acertou!")
}else{
    console.log("Você errou!")
}
  */  


let valor = prompt("Digite o valor da compra: R$ ")
valor = parseFloat(valor)
let a_vista = prompt("Você vai pagar á vista? Resposta: ")

// Se for usar uma variável dentro do IF, é preciso criar ela fora dele

let total = valor

if(a_vista == "sim"){
    total = valor - valor * 0.10
}

console.log("O valor final será: "+total)