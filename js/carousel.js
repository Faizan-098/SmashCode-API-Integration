// Carousel
let rightBtn = document.querySelector('.right');
let leftBtn = document.querySelector('.left');
let imgs = document.querySelectorAll('.image')
let counter=0;
rightBtn.addEventListener('click',()=>{
    counter++;
  if(counter < imgs.length){
      console.log(counter);
shiftImage()
  }

})
leftBtn.addEventListener('click',()=>{
  counter--;
shiftImage()
})
function shiftImage(){
  imgs.forEach(img =>{               
    img.style.transform=`translateX(-${counter*100}%)`
  })
}
setImage= ()=>{
  imgs.forEach((img,index)=>{
    img.style.left=`${index*100}%`
  })
}
setImage();