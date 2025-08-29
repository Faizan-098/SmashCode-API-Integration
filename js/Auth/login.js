let form = document.querySelector('form');
let userEmail = document.querySelector('#email');
let userPassword = document.querySelector('#password');
let loader = document.querySelector('.img-bg');
loader.style.display='none';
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

// Get Data from api
 let getUserData = async(userLoginData)=>{
      try{
          loader.style.display='flex';
           let response1 =await fetch('https://688796f9071f195ca9815ff1.mockapi.io/api/todo/userstodo');
           let data = await response1.json();

          //  Find Email && Password
           let isAccountExist = data.find((user)=> {
            if(user.email == userLoginData.email && user.password == userLoginData.password){
               return user;
            }
          });

          // Check Email
           if(isAccountExist == undefined){
            loader.style.display='none';
            alert('Account is not exist!');
            return;
           }else{
            loader.style.display='none';
            isAccountExist.isLogin=true;
            localStorage.setItem('auth',JSON.stringify(isAccountExist))
            alert('Login Successfully!');
           }
           userEmail.value='';
           userPassword.value='';
           window.location.href='./Profile.html'
        }catch(err){
          loader.style.display='none';
          alert('Server Error Occured!')
        } 
      
      }
// loginData
form.addEventListener('submit',(e)=>{
  e.preventDefault();
  let emailPattern =/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  if( userEmail.value === ''|| userPassword.value === ''){
    alert('Fill Al the field')
  }else if(!(emailPattern.test(userEmail.value))){
   alert('Email should be like example123@gmail.com.');
  }else if(userPassword.value.length<8){
   alert('Minimum password Length must be 8.')
  }else{
    let userLoginData = {
      'email': userEmail.value,
      'password': userPassword.value,
    }
    getUserData(userLoginData)
    
  }
});