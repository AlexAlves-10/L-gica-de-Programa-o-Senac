
// Ativ. 1 -> Mostre o valor da compra de um produto e o valor pago
//            pelo cliente e exiba qual é o troco

let valor_compra = 38
let valor_cliente = 50
let troco = valor_cliente - valor_compra
console.log("O troco será de R$ "+troco)

// Ativ. 2 -> Converta um valor em reais para dólar e euro

let real = 5
let dolar = 5.5
let euro = 6.7
let multi = real * euro
let multi_2 = real * dolar

console.log(" Real para dolar fica " + multi_2)
console.log(" Real para euro fica " + multi)


// Ativ. 3: transforme uma temperatura de graus Celsius para
//          graus Kelvin e para graus Farenheight

let Celsius = 21
let gra_fah = (Celsius * 9/5)+ 32
let gra_Kel = (Celsius + 273.15)

console.log (" Temperatura em Graus Celsius para Farenheight fica " + gra_fah)
console.log (" Temperatura em Graus Celsius para Kelvin fica " + gra_Kel)


// Ativ. 4: descubra qual é a distância da borda de um círculo 
//          até o centro

let circulo = 20
console.log(" A distancia da borda de um circulo com diametro de 20 é " + (circulo / 2 ))


// Ativ. 5: calcule o tamanho da área de um quadrado

let quadrado = 25
console.log(" A aréa total de um quadrado com 25m de altura é " + quadrado*2)

// Ativ. 6: calcule o tamanho da área de um retangulo

let base_ret = 12
let altura_ret = 6
let retangulo = base_ret * altura_ret

console.log("A aréa do retangulo é " + retangulo)



// Ativ. 7: um aluno tipo na primeira prova a nota 7
//          na segunda prova a nota 9
//          Mostre a média final do aluno (o resultado tem que ser 8)


let p1 = 7
let p2 = 9
let media_final = (p1 + p2) /2

console.log("A média final do aluno foi " + media_final)

