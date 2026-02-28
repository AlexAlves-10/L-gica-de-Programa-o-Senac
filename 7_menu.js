let prompt = require("prompt-sync")()

let resposta = Math.floor(Math.random() * 10 + 1) 
let numero = 0
let tentativas = 0


while(numero != resposta){
    numero = parseInt(prompt("Digite um número: "))
    tentativas++

    if(numero == resposta){
        console.log("Parabéns você acertou")
        break
  } else{
        console.log("Você errou!")
        if(tentativas == 3){
            console.log("Acabou o número de tentativas")
            break
        }
  }

}
