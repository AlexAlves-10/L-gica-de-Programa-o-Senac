let prompt = require("prompt-sync")()

let pao = prompt("Digite o valor do Pão: RS ") 
pao = parseFloat(pao)

let salsicha = prompt("Digite o valor da Salsicha: RS ") 
salsicha = parseFloat(salsicha)

let bacon = prompt("Digite o valor do Bacon: RS ") 
bacon = parseFloat(bacon)

let pure_de_batata = prompt("Digite o valor do purê de batata: RS ") 
pure_de_batata = parseFloat(pure_de_batata)

let salada = prompt("Digite o valor da salada: RS ") 
salada = parseFloat(salada)

let batata_palha = prompt("Digite o valor da Batata palha: RS ") 
batata_palha = parseFloat(batata_palha)

let hotdog_simples = pao + salsicha + pure_de_batata
let dog_salada = pao + salsicha + salada
let dog_duplo_especial = pao + (salsicha *2) + pure_de_batata + bacon
let dog_tudo = pao + (salsicha *2) + (pure_de_batata *2) + bacon + salada

let lucro_1 = hotdog_simples + (hotdog_simples* 0.20)
let lucro_2 = dog_salada + (dog_salada* 0.20)
let lucro_3 = dog_duplo_especial + (dog_duplo_especial* 0.20)
let lucro_4 = dog_tudo + (dog_tudo* 0.20)

console.log("O hotdog simples a preço de custo é: "+hotdog_simples+ " "+ ("Com o valor de lucro fica: "+ lucro_1))
console.log("O dog salada a preço de custo é: "+dog_salada+ " "+ ("Com o valor de lucro fica: "+ lucro_2))
console.log("O dog duplo especial preço de custo é: "+dog_duplo_especial+ " "+ ("Com o valor de lucro fica: "+ lucro_3))
console.log("O dog tudo a preço de custo é: "+dog_tudo+ " "+ ("Com o valor de lucro fica: "+ lucro_4))


// para arredondar usa .tofixed(2)