let preco = Number(prompt('valor do produto'))
let desconto = preco * 10/100
let a_vista = preco - desconto
let parcela = preco / 3
alert('valor do produto é ' + preco + "opcao de pagamento à vista " + a_vista + " Ou 3x de:" + parcela)