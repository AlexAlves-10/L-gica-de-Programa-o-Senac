let prompt = require("prompt-sync")()

let n1 = prompt("Digite um número: ") //guardar o textp normal
n1 = parseInt(n1) //transformar o texto em número

// Receber o texto normal e transformar direto como número na linha
let n2 = parseInt( prompt("Digite outro número: "))


let conta = n1 + n2

console.log("A conta é: "+conta)




