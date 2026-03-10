 
//  this file only for managing the information,  It doesn't care what the website looks like
 export let cart;
 
loadFromStorage();

 export function loadFromStorage(){
    cart = JSON.parse(localStorage.getItem('cart'));
    if(!cart){
      cart=  [{
        productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity:2,
        deliveryOptionId:'1'
      },{
        productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity:1,
        deliveryOptionId:' 3'
      }];
    }
 }

 function saveToCart(){
  localStorage.setItem('cart', JSON.stringify(cart) );
 }
 
 export function addToCart(productId){

 let machingItem;
     cart.forEach((item)=>{
      // ئەگەر بۆ جاری دووەم هەمان ئۆردەری داگرت 
       if(productId === item.productId){
        // ئەم مەرجە دیاری دەکات کە لە کامە ئایدی داتاکان وەردەگری.
     machingItem = item;
       }
     });
 //  ئایتمەکە لەناو ماچینگ ئایتم خەزن بوە لۆیە لێرە  ئاوا دەنوسینmachingItem.quantity +=1;
//  ئەگەر بۆ جاری دووەم بەتنەکەی داگرت
     if(machingItem){
       machingItem.quantity +=1;
      //  ئەگەر بۆ جاری یەکەم بەتنەکەی داگرت
     }else{
       cart.push({
       productId:productId,
       quantity:1,
       deliveryOptionId:'2'
     });
     }

     saveToCart();
  }

  export function removeFromCart(productId){

    const newCart = [];

    cart.forEach((cartItem) => {
      if(cartItem.productId !== productId){
        newCart.push(cartItem);
      } 
    });
    // دووبارە ئایتمەکان دەگەڕێنینەوە بۆناو کارت
    cart = newCart;
    saveToCart();
  }


export function updateDeliveryOption(productId , deliveryOptionId){
  let matchingItem;

  cart.forEach((cartItem) => {
if(productId === cartItem.productId){
  matchingItem = cartItem
}
  });
 matchingItem.deliveryOptionId = deliveryOptionId;

 saveToCart();
}
  
  