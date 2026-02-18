async function addItem(usercart, item) {
usercart.push(item);
    
}


async function removeItem(usercart, item) {
const indexFoud = usercart.findIndex((i) => i.name === item.name);
if (indexFoud == -1) {
    console.log("Item não encontrado no carrinho.");
    return; 
}


if(usercart[indexFoud].quantity > 1) {
    usercart[indexFoud].quantity -= 1;
    return;
}


if  (usercart[indexFoud].quantity === 1) {
usercart.splice(indexFoud, 1);
     return; 
}
}




async function delItem(usercart, name) {
const index = usercart.findIndex(item => item.name === name);   
if (index !== -1) {
  usercart.splice(index, 1);
}
}


async function calculateTotal(usercart) {
    const result = usercart.reduce((total, item) => total + item.subtotal(), 0);
  console.log(result);

}


async function displaycart(usercart) {
    console.log("Itens no carrinho:");
    usercart.forEach( (item, index) => {
        console.log(`${index + 1}. ${item.name} - Preço: R$${item.price.toFixed(2)} - Quantidade: ${item.quantity} - Subtotal: R$${item.subtotal().toFixed(2)}`);
    });
}


export { addItem, removeItem, delItem, calculateTotal, displaycart }; 