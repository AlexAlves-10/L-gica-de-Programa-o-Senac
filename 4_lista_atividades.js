
let prompt = require("prompt-sync")()

/*
1 - Peça para o usuário digitar uma senha e em seguida repetir a mesma senha.
Mostre uma mensagem informando se as senhas são iguais ou não.
*/


function atividade_senha() {

    let senha = prompt("Digite sua senha: ")
    let repeat = prompt("Digite novamente sua senha: ")

    if (senha == repeat) {
        console.log("As senhas estão iguais")
    } else {
        console.log("As senhas não condizem")
    }
}


/*
2 - Pergunte um número para o usuário e, em seguida, mostre se o número digitado
é positivo ou negativo
*/

function positivo_negativo() {
    let numero = parseFloat(prompt("Digite um número: "))
    if (numero >= 0) {
        console.log("O número digitado é positivo")
    } else {
        console.log("O número digitado é negativo")
    }
}

/*
3 - Peça para o usuário digitar duas notas de um aluno e faça uma média, mostrando se
está aprovado ou reprovado, sendo a média 7 para aprovação.
*/


function atividade_nota() {
    let nota_1 = parseFloat(prompt("Digite a nota da prova 1: "))
    let nota_2 = parseFloat(prompt("Digite a nota da prova 2: "))

    let media = (nota_1 + nota_2) / 2

    console.log("A média foi: " + media)

    if (media > 6) {

        if (media == 10) {
            console.log("Parabéns você tirou a nota máxima!")
        } else {
            console.log("Você está aprovado!")

        }
    } else {

        if (media == 6) {
            console.log("Você tirou exatamente 6! Foi por pouco.")
        } else {
            console.log("Você foi reprovado...")
        }

    }

}
/*
4 - Faça um programa para postos de combustível. Pergunte a quantidade de litros desejado
e o tipo de combustível do carro, sendo as opções:
A (Álcool, custando R$ 4,29)
G (Gasolita, custando R$ 5,90)
Mostre a mensagem: "Para abastecer X Litros de Y fica no total de R$ Z"
sendo X a quantidade de litros, Y o nome do combustível e Z o total da conta
*/

function atividade_combustivel() {
    let litros = parseFloat(prompt("Qual a quantidade de litros que deseja: "))
    let combustivel = prompt("Qual o tipo de combustível: ")

    let alcool = litros * 4.29
    let gasolina = litros * 5.90

    if (combustivel == "alcool") {
        console.log("Para abastecer a quantidade de " + litros + " litros de " + combustivel + " Fica no total de R$: " + alcool)
    } else if (combustivel == "gasolina") {
        console.log("Para abastecer a quantidade de " + litros + " litros de " + combustivel + " Fica no total de R$: " + gasolina)
    } else {
        console.log("Não foi informado um tipo de combustível válido")
    }
}

/*
5 - As maçãs custam R$ 1,30 cada se forem compradas menos de uma dúzia, e R$ 1,00 se 
forem compradas pelo menos 12. Escreva um programa que leia o número de maçãs 
compradas, calcule e escreva o custo total da compra
*/

function atividade_maca() {
    let macas = parseInt(prompt("Qual a quantidade de maças deseja comprar? "))

    let t1 = macas * 1.30
    let t2 = macas * 1

    if (macas <= 12) {
        console.log("O total da compra fica: R$ " + t1)
    } else {
        console.log("O total da compra fica: R$ " + t2)
    }
}

/*
6 - Escreva um programa que leia a velocidade de um carro.
Se ele ultrapassar 80Km/h, mostre uma mensagem dizendo que ele foi multado.
A multa vai custar R$7,00 por cada Km acima do limite.
*/

function atividade_velocidade() {
    let velocidade = parseInt(prompt("Em qual velocidade o carro estava? "))
    let multa = (velocidade - 80) * 7

    if (velocidade > 80) {
        console.log("O valor da multa é: R$ " + multa)
    } else {
        console.log("tudo certo")
    }
}

/*
7 - Escreva um programa para aprovar o empréstimo bancário para a compra de uma casa. 
Pergunte o valor da casa, o salário do comprador e em quantos anos ele vai pagar.
A prestação mensal não pode exceder 30% do salário ou então o empréstimo será negado.

*/

function atividade_emprestimo() {
    let valor_casa = parseFloat(prompt("Digite o valor da casa: R$ "))
    let salario = parseFloat(prompt("Digite o valor do seu salário: R$ "))
    let anos_para_pagar = parseFloat(prompt("Em quantos anos pretende pagar? : "))

    let parcelas = valor_casa / (anos_para_pagar * 12)
    let limite_para_pagar = salario * 0.30

    if (parcelas > limite_para_pagar) {
        console.log("O empréstimo foi negado")
    } else {
        console.log("O empréstimo está aprovado")
    }
}