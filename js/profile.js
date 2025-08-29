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

let profileSection = document.querySelector('.profile-section');
let authData = JSON.parse(localStorage.getItem('auth')) || {};

// Debug: See keys of the object
console.log(Object.keys(authData)); 

if (Object.keys(authData).length > 0 && authData.isLogin) {
  profileSection.innerHTML = `
    <h2>${authData.name} Information</h2>
    <div class="profile">
      <div class="profil-img">
        <img src="../images/defaultProfile.png" id = 'profile-img' alt="profile">
        <input type="file" class="fileUpload" onchange='changeFile(event)'>
        <hr>
        <div class="logout-btn" onclick="logout()">
          Logout
        </div>
      </div>
      <div class="profil-info">
        <p><b>Full Name:-</b> ${authData.name}</p>
        <p><b>Email:-</b> ${authData.email}</p>
      </div>
    </div>
  `;
} else {
  profileSection.innerHTML = `<h1 class="server-error">Please Login for creating Profile!</h1>`;
}


// logout
function logout(){
localStorage.removeItem('auth');
window.location.href='../index.html'
  
}

function changeFile(e) {

  let file = e.target.files[0]; // Get the selected file
  let img = document.querySelector('#profile-img');

  if (file && file.type.startsWith('image/')) {
    let reader = new FileReader();

    reader.onload = (event) => {
      img.src = event.target.result; // Set image src to base64 string
    };

    reader.readAsDataURL(file); // Convert file to base64
  } else {
    alert('Please select an image file');
  }
}