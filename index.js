import creatItem from "./services/iten.js";
import * as cartService from "./services/cart.js";  


const myCar = [];
const wishlist = [];

console.log("Bem vindo ao carrinho de compras!\n"); 



const item1 = await creatItem("Teclado", 10.00, 2);
const item2 = await creatItem("Mouse", 30.00, 1);
const item3 = await creatItem("Carrinho", 5.00, 5);   

await cartService.addItem(myCar, item1);
await cartService.addItem(myCar, item2);
await cartService.addItem(myCar, item3);  


await cartService.displaycart(myCar);

//await cartService.delItem(myCar, item2.name);-> DELETA o item com o nome "Mouse" do carrinho

//await cartService.removeItem(myCar, 1); -> Remove o item na posição 1 (Mouse)
 



console.log("o total do carrinho é:\n");
await cartService.calculateTotal(myCar);
