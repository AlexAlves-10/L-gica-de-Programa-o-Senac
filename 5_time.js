let prompt = require("prompt-sync")()


// Futebol

function atividade_futebol(){
let time_1 = parseInt( prompt("Digite os gols do time 1: "))
let time_2 = parseInt( prompt("Digite os gols do time 2: "))

// Jeito 1 de fazer com vários IFs

if(time_1 > time_2){
    console.log("O time 1 Venceu!")
}

if(time_2 > time_1){
    console.log("O time 2 Venceu!")
}


if(time_2 == time_1){
    console.log("EMPATE!")
}


// Jeito 2 emendando o if no else CUIDADO !

if(time_1> time_2){
    console.log("O time 1 venceu!")

}else if(time_2 > time_1){
    console.log("O time 2 venceu!")
}
else{
    console.log("Empate")
}
    }



