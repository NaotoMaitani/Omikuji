function getRandomImage(){
    const number = Math.floor
    const imagePath = `./images/omikuji-${number.toString()}.png`;
    return imagePath;
}

//console.log(getRandomImage());

function playOmikuji(){   //console.log("Clicked!");
    const timer = setInterval(function(){
        document.querySelector("#js-result").setAttribute("src",getRandomImage());
    },100);

    setTimeout(function(){
        clearInterval(timer);
    },3000);

}

document.querySelector("#js-button").addEventListener("Click",playOmikuji);


