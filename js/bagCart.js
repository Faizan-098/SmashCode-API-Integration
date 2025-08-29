let bagIcon = document.querySelector(".bag");
let bagCounter = document.querySelector(".bag > .counter");
let tableBody = document.querySelector("tbody");
let quantity = document.querySelector('.display-quantity');
let orderSummary = document.querySelector('.order-summary');


// update bag counter
let updateBagCounter = ()=>{
lengthOfBag =  JSON.parse(localStorage.getItem('id')) || [];
if(lengthOfBag.length > 0){
  bagCounter.textContent = lengthOfBag.length;
  bagIcon.classList.add('show')
}else{
  bagCounter.innerHTML='';
  bagIcon.classList.remove('show')
}
}
updateBagCounter();

// Return LocatlStorageData
let returnCartData = () => (JSON.parse(localStorage.getItem('id')) || []);

// Count Quantity
let countQuantity = (data)=>{
   return data.reduce((prev,curr) => prev+curr.quantity,0);
}

// Sum Of Subtotal
let sumOfSubtotal = (data)=>{
   return data.reduce((prev,curr) => prev + (curr.quantity * curr.price),0);
}
// Discount
let discount = (data)=>{
  return data.reduce((prev,curr) => ( sumOfSubtotal(data) * 0.10).toFixed(2) ,0);
}
// Sum Ofv Total
let sumOfTotal = (data)=>{
   return data.reduce((prev,curr) => (sumOfSubtotal(data) - discount(data)).toFixed(2) ,0);
}
   
// Order Summary
let displayOrderSummary = ()=>{
  let data = returnCartData();
  orderSummary.innerHTML=`<h2 class='summary-heading'>Order Summaray</h2>
     <div class="amount-detail">
       <div class="Quantity">
        <h3>Quantity :-</h3>
        <p>${countQuantity(data)}</p>
      </div>
      <div class="subtotal">
        <h3>Subtotal :-</h3>
        <p>Rs. ${sumOfSubtotal(data)}</p>
      </div>
       <div class="discount">
        <h3>Total Discount :-</h3>
        <p> ${discount(data)}%</p>
      </div>
      <hr>
       <div class="final-price">
        <h3>Grand Total :-</h3>
        <p>Rs. ${sumOfTotal(data)}</p>
      </div>
     </div>
     <div class="checkout-btn" onclick='proceedToCheckout()'>
      Proceed to checkout
     </div>`
       
}
displayOrderSummary()

// display cart
let displayCart= ()=>{
   tableBody.innerHTML='';
   let localStorageData = returnCartData();

   if(localStorageData.length > 0 ){
     localStorageData.forEach((item) => {
       tableBody.innerHTML += `
       <tr>
        <td>
          <img src=".${item.img}" alt="item">
        </td>
        <td>
          ${(item.name.slice(-5)) == 'Kurta' ? 'Kurta' : 'Perfum'}
        </td>
        <td>
          Rs.${item.price}
        </td>
          <td>
          Rs. ${(item.quantity * item.price)}
        </td>
        <td>
          <div class="inc-dec-container">
            <button onclick='decrement(${item.id})'>-</button>
            <span class='display-quantity'>${item.quantity}</span>
            <button onclick='increment(${item.id})'>+</button>
          </div>
        </td>
        <td>
          <div class="delete-cart" onclick='removeCart(${item.id})' >
            <i class="fa-solid fa-trash"></i>&nbsp; Remove Record
          </div>
        </td>
           </tr>`;
          });
    }else{
         tableBody.innerHTML=`<h1 class='server-error'>Your Shopping is Empty!</h1>`;
      }
   displayOrderSummary()    
};
displayCart()

// Increment & decrement function
let decrement =(id)=>{
  let data = returnCartData();
   let findObj = data.find( item => item.id == id);
   if( findObj && findObj.quantity > 1){
    findObj.quantity-=1;
    localStorage.setItem('id',JSON.stringify(data));
    displayCart();
   }
}

let increment =(id)=>{
 let data = returnCartData();
   let findObj = data.find( item => item.id == id);
   if(findObj){
    findObj.quantity+=1;
   localStorage.setItem('id',JSON.stringify(data));
    displayCart();
   }
   
}


// Remove from cart
let removeCart = (id)=>{
  let data = returnCartData();
  console.log(data,id);
  
  let filteredData = data.filter(item => item.id != id);
console.log(filteredData);

     localStorage.setItem('id',JSON.stringify(filteredData));
    displayCart();
    updateBagCounter()
}


// Proceed to checkout
let proceedToCheckout = ()=>{
  let data = returnCartData();
  if(data.length>0){
    window.location.href='../html/proceed.html'
  }else{
    alert('Nothing for Proceed!')
  }
}
 