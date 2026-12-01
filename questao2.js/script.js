
let precoUnitario = 12;
let quantidade =5;
let desconto = 8;

let subtotal = precoUnitario * quantidade;
let valorFinal = sbtotal - desconto;

console.log(`Subtotal: R$ ${subtotal.toFixed(2)})`);
console.log(`Valor final: R$ ${valorFinal.toFixed(2)}`);