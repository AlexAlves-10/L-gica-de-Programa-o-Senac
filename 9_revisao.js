// Aula 1: mensagem
console.log("Olá, mundo!")
console.log("\nComeçando a revisão\n")


// Aula 2: Variáveis

let nome = "Murilo"
let salario = 5500.85
let parcelas = 12
let valor_por_parcela = salario / parcelas

console.log("O Sr. "+nome+" vai receber "+valor_por_parcela)

// Aula 4: condição IF

if(salario > 5000){
    console.log("Sim, é maior e tá recebendo muito bem!")
}else{
    console.log("Não está recebendo tudo isso...")
}

// Aula 5: condição dentro de outra condição (IF alinhado)

if(parcelas <= 2){
    salario = salario - salario * 0.05
}else{
    if(parcelas <= 10){
        
       salario -= salario * 0.10
    }else{
        salario = salario * 0.85

    }

}


// Aula 6: Condições com ELSE e IF

if(salario < 1200){
    salario += 100
}else if( salario < 2500 ){
    salario += 235
}else if( salario < 5000 ){
    salario += 300
}else{
    console.log("Você não receberá bonificação!")
}


// Aula 7: Laço de repetição WHILE

let i = 0
while( i < 100 ){
    console.log(i)
    if(i >= 50){
        i++
    }
    
    i++
}



// Aula 8: Listas (array)

let lista_compras = ["Arroz", "Feijão", "Batata"]
lista_compras.push("Macarrão")
lista_compras.push("Laranja")
console.log("O segundo item é: "+lista_compras[1])
lista_compras[3] = "Macarroon"




















