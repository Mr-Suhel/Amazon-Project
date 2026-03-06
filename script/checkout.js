// This file is only for the Checkout Page. It is responsible for what the user sees when they want to pay
import {cart,removeFromCart,updateDeliveryOption} from "../data/cart.js";
import {products} from "../data/products.js";
import {formatCurrency} from "./utils/money.js";
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {deliveryOptions} from '../data/deliveryOptions.js';
hello();
// لەم کۆدەی خوارەوە ئایدیەکە وەردەگری لە کارت وە هەموو ئیمەیجەکان و شتەکان دێتە ئێرە لەڕیگەی ئایدیەکەوە چونکە ئایدیەکە ئۆتۆماتیکی دەچێتە سەر ئایتمەکەی خۆی و  هەرچی لەناو ئەو ئایتمە هەیە لەڕێگەی ئایدیەکەوە وەریدەگرێت
// لەوانەیە پرسیار بکەی بڵێی بۆچی ئایدیەکە لە فایلی پرۆدەکت جەیئێس وەرناگرین ؟ وەلام چونکە ئێمە نامانەوێ ئایدی هەموو سەد ئایتمەکە وەربگری بەڵکو تەنها ئایدی ئەو ئایتمە وەربگرێت کە کە کابرا کلیکی لەسەر کردیە بۆیە ئێمە ئایدی فایلی کارت وەردەگرین 


const today = dayjs();
  const deleveryDate = today.add(7,'days');
 console.log(deleveryDate.format('dddd ,  MMMM D'));



function renderorderSummary(){
    let cartSummaryHTML = '';
    cart.forEach((cartItem) => {
      const productId = cartItem.productId;
      // بۆ خەزنکردنی ناو و رسمەکان  و شتەکان بۆ ناو ماچینگ ئایتم لەڕێگەی ئایتمەکە 
      let matchingProduct;
      products.forEach((product) => {
        if (product.id === productId) {
          matchingProduct = product;
        }
      });

    const deliveryOptionId = cartItem.deliveryOptionId;
      let deliveryOption;
        deliveryOptions.forEach((option) =>{
          if(option.id === deliveryOptionId)
            deliveryOption = option;
        });

      const today = dayjs();
            const deliveryDate = today.add(
              deliveryOption.deliveryDays,
                'days'
              );
          const dateString = deliveryDate.format('dddd , MMMM D');


              

      cartSummaryHTML += `<div class="cart-item-container js-cart-item-cantainer-${matchingProduct.id}">
                <div class="delivery-date">
                  Delivery date: ${dateString}
                </div>

                <div class="cart-item-details-grid">
                  <img class="product-image"
                    src="${matchingProduct.image}">

                  <div class="cart-item-details">
                    <div class="product-name">
                    ${matchingProduct.name}
                    </div>
                    <div class="product-price">
                      $${ formatCurrency(matchingProduct.priceCents)}
                    </div>
                    <div class="product-quantity">
                      <span>
                        Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                      </span>
                      <span class="update-quantity-link link-primary">
                        Update
                      </span>
                      <span class="delete-quantity-link js-delete-link  link-primary"
                      data-product-id=${matchingProduct.id}>
                        Delete
                      </span>
                    </div>
                  </div>


                  <div class="delivery-options">
                    <div class="delivery-options-title">
                      Choose a delivery option:
                    </div>                            
                    ${deliveryOptionsHTML(matchingProduct,cartItem)}
                  </div>
                </div>
              </div>`;

    });

    function deliveryOptionsHTML(matchingProduct,cartItem){

        let html= '';

        deliveryOptions.forEach((deliveryOption) =>{
          const today = dayjs();
          const deliveryDate = today.add(
            deliveryOption.deliveryDays,
              'days'
            );
        const dateString = deliveryDate.format('dddd , MMMM D');

        const priceCent = deliveryOption.priceCents === 0 ? "FREE"
          : `$${formatCurrency(deliveryOption.priceCents)}-`

          const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

          // delivery-option
        html += `<div class="delivery-option js-delivery-option "
        data-product-id = "${matchingProduct.id}"
            data-delivery-option-id = "${deliveryOption.id}">
            
        
            <input type="radio"
              ${isChecked ? 'checked' : ''}
              class="delivery-option-input"
                name="delivery-option-${matchingProduct.id}">
              <div>
                <div class="delivery-option-date">
                  ${dateString}
                </div>
                <div class="delivery-option-price">
                  ${priceCent} Shipping
                </div>
              </div>
            </div>`
    })
    return html;
    }


    document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML;

    document.querySelectorAll('.js-delete-link')
      .forEach((link) => {
        link.addEventListener('click', () => {
          const productId = link.dataset.productId;
          removeFromCart(productId);

          let container = document.querySelector(`.js-cart-item-cantainer-${productId}`);

          container.remove();
        });
        
      });
      

    document.querySelectorAll('.js-delivery-option')
    .forEach((element)=>{
    element.addEventListener('click', () =>{
    const {productId,deliveryOptionId} = element.dataset;
      updateDeliveryOption(productId, deliveryOptionId);
      renderorderSummary();
    });
    });
}
renderorderSummary();