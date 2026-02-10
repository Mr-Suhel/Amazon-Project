import {cart} from '../data/cart.js';
import {products} from '../data/products.js';



let html = '';
products.forEach((param) => {
  html = html + `<div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${param.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${param.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${param.rating.stars *10}.png">
            <div class="product-rating-count link-primary">
             ${param.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(param.priceCents /100).toFixed(2)}
          </div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-Add-to-Cart " data-product-id ="${param.id}">
            Add to Cart
          </button>
        </div>`;

});

document.querySelector('.products-grid-js').innerHTML = html;

document.querySelectorAll('.js-Add-to-Cart')
.forEach((button) => {
  button.addEventListener('click', () => {
  const productId = button.dataset.productId;
 
    let machingItem;
    cart.forEach((item)=>{
      if(productId === item.productId){
    machingItem = item;
      }
    });
//  ئایتمەکە لەناو ماچینگ ئایتم خەزن بوە لۆیە لێرە  ئاوا دەنوسینmachingItem.quantity +=1;
    if(machingItem){
      machingItem.quantity +=1;
    }else{
      cart.push({
      productId:productId,
      quantity:1
    });
    }

// create loop through Array for each quantity
let cartQuantity = 0 ;
    cart.forEach((item)=>{
   cartQuantity += item.quantity;
    })
    document.querySelector('.js-cart-quantity').innerHTML = cartQuantity
  
});
});