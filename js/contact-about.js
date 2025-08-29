// Update BageIcon
let bagIcon = document.querySelector(".bag");
let bagCounter = document.querySelector(".bag > .counter");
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