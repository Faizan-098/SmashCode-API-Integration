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

//Checkout Functionality
let fname = document.querySelector('#firstName');
let lname = document.querySelector('#lastName');
let email = document.querySelector('#email');
let phoneNumber = document.querySelector('#phoneNumber');
let whatsappNumber = document.querySelector('#whatsappNumber');
let country = document.querySelector('#country');
let city = document.querySelector('#city');
let address = document.querySelector('#address');
let form = document.querySelector('form');
let emailPattern =/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

form.addEventListener('submit',(e)=>{
 e.preventDefault();
 console.log(phoneNumber.value,phoneNumber.value.length);
 
 if(fname.value=='' || lname.value=='' || email.value=='' || phoneNumber.value=='' || whatsappNumber.value=='' || country.value=='' || city.value=='' || address.value==''){
  alert('Fill All The Fields!')
 }else if(!emailPattern.test(email.value)){
  alert('Email should follow pattern like example123@gmail.com');
 }else if(phoneNumber.value.length != 11 && whatsappNumber.value.length != 11 ){
  alert('number or Whatsapp number length should be 11')
 }else{
  alert('Place Order Successfully!');
  fname.value='';
  lname.value='';
  email.value='';
  phoneNumber.value='';
  whatsappNumber.value='';
  country.value='';
  city.value='';
  address.value='';
  localStorage.removeItem('id')
  window.location.href='../index.html';

 }
})



