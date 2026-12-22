const art = [
    "Artwork/Digital/Butterfly.PNG",
    "Artwork/Digital/CanonFont.png",
    "Artwork/Digital/Capital City.png",
    "Artwork/Digital/Faded Flashbulb.JPEG",
    "Artwork/Digital/Flagbearers at Rest.png",
    "Artwork/Digital/March Through the Seas.PNG",
    "Artwork/Digital/Project Edison.png",
    "Artwork/Digital/Sea to Bone.PNG",
    "Artwork/Digital/Staccato Blues.PNG",
    "Artwork/Digital/VellLog Decay.png"
];
console.log(art[2])
let randomnumber = Math.floor(Math.random() * ((art.length-1) - 0 + 1)) + 0;
let previousNumber = []
function randomizeNum() {
    randomnumber = Math.floor(Math.random() * ((art.length-1) - 0 + 1)) + 0;
}

const images = document.querySelectorAll('.RandomImage')
images.forEach(images => {
    randomizeNum()
    console.log(randomnumber)
    if(previousNumber.includes(randomnumber)){
        randomizeNum()
        console.log(randomnumber)
        console.log("new randomize")
    }
    if(previousNumber.includes(randomnumber)){
        randomizeNum()
        console.log(randomnumber)
        console.log("new randomize")
    }
    console.log(previousNumber)
    console.log(randomnumber)
    images.src = art[randomnumber]
    previousNumber.push(randomnumber)
    randomizeNum()
});
previousNumber.length = 0

let artImgNumber = 0
const cards = document.querySelectorAll('.Imgcard')
cards.forEach(Imgcard => {
    Imgcard.src = art[artImgNumber]
    artImgNumber += 1
});
artImgNumber = 0



