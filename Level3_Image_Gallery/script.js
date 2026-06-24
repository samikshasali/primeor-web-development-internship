const images = [
    "images_file/image1.jpg",
    "images_file/image2.jpg",
    "images_file/image3.jpg",
    "images_file/image4.jpg"
];

let currentIndex = 0;

function changeSlide() {

    currentIndex++;

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    document.getElementById("slide").src =
        images[currentIndex];
}

setInterval(changeSlide, 3000);

function showImage(img){
    document.getElementById("slide").src = img.src;
}