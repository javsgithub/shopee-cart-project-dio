import createItem from "./services/item.js"
import * as cartService from "./services/cart.js"; 

const userCart = [];
const wishlist = [];

console.log("Welcome to your Shopee Cart!");

//creating the 2 first itens
const item1 = await createItem("Shoes", 100, 5);
const item2 = await createItem("Shirt", 50, 2);
//adding both itens to the cart
await cartService.addItemToCart(userCart, item1);
await cartService.addItemToCart(userCart, item2);
//trying reducing existent and nonexistent itens from the cart
await cartService.removeItem(userCart, item2);
await cartService.removeItem(userCart, item1);
await cartService.removeItem(userCart, "item3");
//trying showing cart list
await cartService.displayCart(userCart);
//trying adding products to the wishlist
await cartService.addItemToCart(wishlist, item1);
await cartService.addItemToCart(wishlist, item2);
//trying excluding an item from the cart
await cartService.deleteItemFromCart(userCart, item2.name);

await cartService.calculateTotal(userCart);
