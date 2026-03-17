  class Cart {
    cartItems;
    #localStorageKey;


 constructor(localStorageKey){
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();
 }



     #loadFromStorage() {
         this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey));
         if (!this.cartItems) {
             this.cartItems = [{
                 productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                 quantity: 2,
                 deliveryOptionId: '1'
             }, {
                 productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
                 quantity: 1,
                 deliveryOptionId: ' 3'
             }];
         }
     }


     saveToCart() {
         localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
     }


     addToCart(productId) {

         let machingItem;
         this.cartItems.forEach((item) => {
             if (productId === item.productId) {
                 machingItem = item;
             }
         });

         if (machingItem) {
             machingItem.quantity += 1;
         } else {
             this.cartItems.push({
                 productId: productId,
                 quantity: 1,
                 deliveryOptionId: '2'
             });
         }

         this.saveToCart();
     }


     removeFromCart(productId) {

         const newCart = [];

         this.cartItems.forEach((cartItem) => {
             if (cartItem.productId !== productId) {
                 newCart.push(cartItem);
             }
         });
         // دووبارە ئایتمەکان دەگەڕێنینەوە بۆناو کارت
         this.cartItems = newCart;
         saveToCart();
     }


     updateDeliveryOption(productId, deliveryOptionId) {
         let matchingItem;

         this.cartItems.forEach((cartItem) => {
             if (productId === cartItem.productId) {
                 matchingItem = cartItem
             }
         });
         matchingItem.deliveryOptionId = deliveryOptionId;

         this.saveToCart();
     }

 }



const cart = new Cart('cart-oop');
const businessCart = new Cart('business-cart');

 

 console.log(cart);
 console.log(businessCart);
 console.log(cart instanceof Cart);