 export const cart =[];


 export function addToCart(productId){
 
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
  }