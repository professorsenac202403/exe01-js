
let nome = prompt("Informe nome do produto");

let valor_unitario = Number( prompt("Informe valor unitário: ") )
let quantidade = Number( prompt("Informe quantidade: ") )

let valor_total = valor_unitario * quantidade

let saida = `Nome Produto: ${nome}\n`
saida = saida + `Valor Unitário: ${valor_unitario}\n`
saida = saida + `Quantidade: ${quantidade}\n`
saida = saida + `Total: ${valor_total}\n`

alert(saida)