var ranveer1 =  document.querySelector(".ranveer1")
var akshya1 = document.querySelector(".akshya1")
var sanjay1 = document.querySelector(".sanjay1")
var aysha1 = document.querySelector(".aysha1")
var yalina1 = document.querySelector(".yalina1")
var ranveer = document.querySelector("#ranveer")
var akshya = document.querySelector("#akshya")
var sanjay = document.querySelector("#sanjay")
var aysha = document.querySelector("#aysha")
var yalina = document.querySelector("#yalina")
var body = document.body;
var songName = document.querySelector("#songName")


ranveer1.addEventListener("click",function(){
    if (ranveer.paused) {
    ranveer.play();
    }else{
        ranveer.pause();
    }
    body.style.backgroundImage = "url('ranveer-artguru.png')";
    songName.innerText = "Dhurandhar - Title Track"
    songName.style.position = "absolute"
    songName.style.top = "35%"
    songName.style.left = "16%"
    songName.style.fontFamily = "Arial";
    songName.style.fontWeight = "600";

});

    akshya1.addEventListener("click",function(){
    if (akshya.paused) {
    akshya.play();
    }else{
        akshya.pause();
    }
    body.style.backgroundImage = "url('https://assets.gqindia.com/photos/6937f64fcf05f1bca2d1cd4b/16:9/w_2560%2Cc_limit/7-must-watch-movies-of-Dhurandhar-actor-Akshay-Khanna_004.jpg')";
    songName.innerText = "FA9LA - Flipperachi"
    songName.style.position = "absolute"
    songName.style.top = "35%"
    songName.style.left = "20%"
    songName.style.fontFamily = "Arial";
    songName.style.fontWeight = "600";



    });

sanjay1.addEventListener("click",function(){
    if (sanjay.paused) {
    sanjay.play();
    }else{
        sanjay.pause();
    }
    body.style.backgroundImage = "url('sanjay-artguru.png')";
    songName.innerText = "Hawa-Hawa"
    songName.style.position = "absolute"
    songName.style.top = "35%"
    songName.style.left = "20%"
    songName.style.fontFamily = "Arial";
    songName.style.fontWeight = "600";


})
aysha1.addEventListener("click",function(){
    if (aysha.paused) {
    aysha.play();
    }else{
        aysha.pause();
    }
    body.style.backgroundImage = "url('ayesha-artguru.png')";
    songName.innerText = "Shararat"
    songName.style.position = "absolute"
    songName.style.top = "35%"
    songName.style.left = "20%"
    songName.style.fontFamily = "Arial";
    songName.style.fontWeight = "600";


})
yalina1.addEventListener("click",function(){
    if (yalina.paused) {
    yalina.play();
    }else{
        yalina.pause();
    }
    body.style.backgroundImage = "url('./yalina-Picsart-AiImageEnhancer.webp')";
    songName.innerText = "Gehra Hua"
    songName.style.position = "absolute"
    songName.style.top = "35%"
    songName.style.left = "20%"
    songName.style.fontFamily = "Arial";
    songName.style.fontWeight = "600";


})



