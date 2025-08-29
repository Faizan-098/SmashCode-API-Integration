
let form = document.querySelector('form');
let username = document.querySelector('#name');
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



// Send User Data
  let sendSignupData = async(userSignUpData)=>{
      try{
          loader.style.display='flex';
           let response1 =await fetch('https://688796f9071f195ca9815ff1.mockapi.io/api/todo/userstodo');
           let data1 = await response1.json();
          //  Find Email
           let isAccountExist = data1.find((user)=> {
            if(user.email == userSignUpData.email){
               return user;
            }
          });
          // Find Password
           let isPasswordExist = data1.find((user)=> {
            if(user.password == userSignUpData.password){
               return user;
            }
          });
          // Check Email
           if(isAccountExist != undefined){
            loader.style.display='none';
            alert('Account is already exist!');
            return;
           }
            // Check Password
          if(isPasswordExist != undefined){
            loader.style.display='none';
             alert('Password is already Used!');
             return
           }
          //  Creat Account
            let response2 = await fetch('https://688796f9071f195ca9815ff1.mockapi.io/api/todo/userstodo', { 
             method: "post",
             headers: {
               'Accept': 'application/json',
               'Content-Type': 'application/json'
             },
             body: JSON.stringify(userSignUpData)
           });
           let data = await response2.json();
           loader.style.display='none';
           username.value='';
           userEmail.value='';
           userPassword.value='';
           alert('Acccount Created Successfully!')
           window.location.href='./login.html'
        }catch(err){
          loader.style.display='none';
        alert('Server Error Occured!')
        } 
      
      }

// Sign up Btn
form.addEventListener('submit',(e)=>{
  e.preventDefault();
  let emailPattern =/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  if(username.value === '' || userEmail.value === ''|| userPassword.value === ''){
    alert('Fill Al the field')
  }else if(!(emailPattern.test(userEmail.value))){
   alert('Email should be like example123@gmail.com.');
  }else if(userPassword.value.length<8){
   alert('Minimum password Length must be 8.')
  }else{
    let userSignUpData = {
      'name': username.value,
      'email': userEmail.value,
      'password': userPassword.value,
    }
    
    sendSignupData(userSignUpData);
  }
});
