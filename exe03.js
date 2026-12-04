
let num_hora = prompt("Informe número horas trabalhadas: ")
num_hora = Number(num_hora) // conversão de texto para numero

let valor_hora = prompt("Informe valor da hora")

let salario = num_hora * valor_hora

let saida = `O salário é R$ ${salario.toFixed(2)}`

alert(saida)