//adding a item to the cart
async function addItemToCart(userCart, item) {
    userCart.push(item);
    return userCart;
}
//deleting an item from the cart: deletes a product from the cart by its name
async function deleteItemFromCart(userCart, itemName) {
    
    const index = userCart.findIndex((item) => item.name === itemName);

    if (index !== -1) {
        userCart.splice(index, 1);
    }
}
//removing/reducing an item from the cart: reduces the quantity of the same product
async function removeItem(userCart, item) {
    const indexFound = userCart.findIndex(p => p.name === item.name);

    if (indexFound == -1) {
        console.log("Item not found in the cart.");
    } else if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1;
    } else if (userCart[indexFound].quantity == 1) {
        userCart.splice(indexFound, 1);
    }
}
//calculating the total of the cart
async function calculateTotal(userCart) {
    console.log("\nShoppee Cart Total is:\n");
    
    console.log(`Total🛒: ${userCart.reduce((total, item) => total + item.subtotal(), 0)}\n`);
}
//showing the cart list
async function displayCart(userCart) {
    console.log("\nShopee Cart List:")
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | Quantity: ${item.quantity}x | Subtotal: R$ ${item.subtotal()}}`)
    })
}

export {
    addItemToCart,
    deleteItemFromCart,
    removeItem,
    calculateTotal,
    displayCart
}