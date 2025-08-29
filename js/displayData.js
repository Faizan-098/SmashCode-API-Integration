// Declare Variables
let cartContainer = document.querySelector(".product-grid");
let veiwSection = document.querySelector(".view-section");
let bagIcon = document.querySelector(".bag");
let bagCounter = document.querySelector(".bag > .counter");

let loader = document.querySelector(".img-bg");

// display data
let fetchData = async () => {
  try{
    let response = await fetch(
    "https://688796f9071f195ca9815ff1.mockapi.io/api/todo/product"
  );
  let data = await response.json();
  data.forEach((item) => {
    cartContainer.innerHTML += `
        <div class="card" id=${item.id}>
          <div class="img">
            <img src="${item.img}" alt="product" />
          </div>
          <p class='rat-container'><span class='rating'>★★★★</span> ${item.rating}</p>
          <p>${item.name}</p>
        </div>`;
    loader.style.display = "none";
  });
  }catch(err){
    loader.style.display = "none";
    cartContainer.innerHTML='Server Error is Occured!';
  }
};
fetchData();


// on click funcion for view product
cartContainer.addEventListener("click", (e) => {
  loader.style.display = "flex";
  if (e.target.id) {
    let fetchData = async () => {
        try{
          let response = await fetch( `https://688796f9071f195ca9815ff1.mockapi.io/api/todo/product/${e.target.id}`);
          let data = await response.json();
          let findData = data;
          veiwSection.innerHTML=`
          <div class="veiw-product">
            <div class="product-img">
              <img src="${findData.img}" alt="img">
            </div>
            <div class="product-info">
           <div class="product-name">
              Name : <span> ${findData.name}</span>
           </div>
           <div class="category">
            Category : <span>${findData.name.slice(-5) == 'Kurta' ? 'Kurta' : 'Perfume'}</span>
           </div>
           <div class="rating">
            Rating :<span class="stars">★★★★</span> <span>${findData.rating}</span>
           </div>
           <div class="price">
            Price : <span>PKR ${findData.price}</span>
           </div>
           <div class="shipping">
            Shipping : Free Shipping
           </div>
           <div class="add-to-bag" onclick='addToBag(${findData.id})'>
                ADD TO BAG
           </div>
           <div class="details">
           ${findData.description}
           </div>
       </div>
       <div class="close-view-product">
        ✖
       </div>
     </div>
          `
          loader.style.display='none'
          veiwSection.classList.add('show')
        }catch(err){
          alert('Server Error is Occured!')
          loader.style.display='none'
          }
    };
    fetchData();
  }
});
//  close view product when i click close btn or view container
veiwSection.addEventListener("click", (e) => {
  if (
    e.target.classList.contains("view-section") ||
    e.target.classList.contains("close-view-product")
  ) {
    veiwSection.classList.remove("show");
  } else {
  }
});



// Add to bag
let localstorageData = JSON.parse(localStorage.getItem('id')) || [] ;
let addToBag = (id)=>{
if(id){
  let fetchData = async () => {
     try{
        let isExistId = localstorageData.find( item => item.id == id);
      if(isExistId){
        isExistId.quantity++;
        localStorage.setItem('id',JSON.stringify(localstorageData));
         updateBagCounter()
        alert(`${isExistId.name} is Added Successfully!`);
         veiwSection.classList.remove('show');
        
      }else{
        let response = await fetch(`https://688796f9071f195ca9815ff1.mockapi.io/api/todo/product/${id}`);
        let data = await response.json(); 
        localstorageData=[...localstorageData,data];
        localStorage.setItem('id',JSON.stringify(localstorageData));
         updateBagCounter()
        alert(`${data.name} is Added Successfully!`)
         veiwSection.classList.remove('show');
      }
    }catch(err){
        cartContainer.innerHTML='Server Error is Occured!';
      }
}
fetchData();

}else{
  alert('Id is not found')
}
 
}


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
updateBagCounter() 