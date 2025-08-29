// // Toggle Btn
// let toggleMenu=document.querySelector('.menu-toggle');
// let nav=document.querySelector('nav');


// toggleMenu.addEventListener('click',()=>{
//  nav.classList.toggle('show')
// })

// document.body.addEventListener('click',(e)=>{
//  if(!(e.target.src)){
//   nav.classList.remove('show')
//  }
  
// })

// Toggle Menu Button
const toggleMenu = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

// Toggle navigation visibility
toggleMenu.addEventListener('click', (e) => {
  e.stopPropagation(); // Prevent body click from firing
  nav.classList.toggle('show');
});

// Close nav when clicking outside
document.body.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && !toggleMenu.contains(e.target)) {
    nav.classList.remove('show');
  }
});



