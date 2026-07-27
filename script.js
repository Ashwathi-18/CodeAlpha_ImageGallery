
const images=[
"images/image1.jpg",
"images/image2.jpg",
"images/image3.jpg",
"images/image4.jpg",
"images/image5.jpg",
"images/image6.jpg",


];

let currentIndex=0;

function openImage(index){
currentIndex=index;
document.getElementById("lightbox").style.display="flex";
document.getElementById("lightbox-img").src=images[currentIndex];
}

function closeImage(){
document.getElementById("lightbox").style.display="none";
}

function changeImage(step){
currentIndex+=step;

if(currentIndex<0){
currentIndex=images.length-1;
}

if(currentIndex>=images.length){
currentIndex=0;
}

document.getElementById("lightbox-img").src=images[currentIndex];
}