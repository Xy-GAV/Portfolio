const featuredPiece = document.getElementById("featuredPiece")
let medium = document.getElementById("medium")
let size = document.getElementById("size")
let year = document.getElementById("year")
let artStatement = document.getElementById("statement")
let artworkTitle = document.getElementById("artworkTitle")
let CurrentArtwork = ""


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

cards.forEach(Imgcard => {
    Imgcard.onclick = function() {
        // console.log(this.src)
        CurrentArtwork = this.src
        console.log(CurrentArtwork)
        if(CurrentArtwork != ""){
        if(CurrentArtwork.includes(art[0])){
            console.log("Butterfly")
            artworkTitle.innerText="Butterfly"
            size.textContent="N/A"
            year.innerText="2026"
            medium.innerText="Procreate"
            artStatement.innerText="The brother of Tai Chen, featured here, is a ‘villain’ and a butcher. I wanted to play with implementing type into the conflict between the two brothers illustratively. It was listening to a song that brought me to what ‘butterflying’ means regarding the preparation of meat, and the idea came to me of three facial angles, one showing Tai earnestly and the profile as the ‘B’ in butterfly. Red is the color of passion and when put with yellow, incites hunger, which pairs well with the roots of this concept in butcher motifs."
            featuredPiece.src = art[0]
        } 
        else if (CurrentArtwork.includes(art[1])){
            console.log("Canon")
            artworkTitle.innerText="Canon"
            size.textContent="11in x 8.5in"
            year.textContent="2026"
            console.log(year.innerText)
            medium.textContent="Adobe Illustrator"
            artStatement.textContent="The font used in 'Capital City' and developed for the visual identity of a collaborative story project. It's made for subheadings under the decorative type of the project logo, while being able to stand on its own as a title font in all caps. Sans serif and blocky for a modern and slightly cyber mood."
            featuredPiece.src = art[1]
        }
        else if (CurrentArtwork.replace("%20"," ").includes(art[2])){
            console.log("CapCit")
            artworkTitle.innerText="Capital City"
            size.textContent="13.67in x 8.5in"
            year.textContent="2026"
            console.log(year.innerText)
            medium.textContent="Adobe Photoshop & Illustrator, Blender, Procreate"
            artStatement.textContent="A map of the fictional continental alliance, Corona, and the world capital, Prominence. It shows a map of the area alongside one of the towers from the notable Academy in Prominence, done by hand in 3D modeling software. It's as much of a capital map as it is a star chart, alliances written in the constellations."
            featuredPiece.src = art[2]
        }
        else if (CurrentArtwork.replace("%20"," ").includes(art[3])){
            console.log("flashbulb")
            artworkTitle.innerText="Faded Flashbulb"
            size.textContent="n/a"
            year.textContent="2026"
            console.log(year.innerText)
            medium.textContent="Adobe Photoshop & Procreate"
            artStatement.textContent="Memory is fickle, and the way that each person can visualize it is different. The background shows the visual, a father and child, and the foreground blackout poetry. The white bars obscure the figures, as to do our memories of childhood become obscure as we grow. While the full paragraph denotes the entirety of the moment, what remains is only a fragment of the memory. And in a literal sense, it’s all pieces together. Different photos collaged and placed upon each other to create texture but also is emblematic of how scattered memory can be."
            featuredPiece.src = art[3]
        }
        else if (CurrentArtwork.replaceAll("%20"," ").includes(art[4])){
            console.log("FlagBear")
            artworkTitle.innerText="Flagbearers at Rest"
            size.textContent="n/a"
            year.textContent="2026"
            console.log(year.innerText)
            medium.textContent="Blender, Procreate, Photoshop"
            artStatement.textContent="It is an unfair expectation that minorities are to always be defending their right to exist rather than putting blame on the people who choose to hate them. It is tiring to have to fight and yell and preach so you may be allowed to live. The things we make fountains and statues out of are ‘great’ things, of importance and not to be forgotten. And I give that importance to a break. It is important to carry your flag, to make your voice heard, but you can’t do it with a broken back. I modeled the fountain in 3D and touched up the figures in drawing program after it was rendered. There is no specific creed given to the flags, but the bearers are intended to be trans. Though, anyone, truly, can see themselves in them."
            featuredPiece.src = art[4]
        }
        else if (CurrentArtwork.replaceAll("%20"," ").includes(art[5])){
            console.log("March through the Seas")
            artworkTitle.innerText="March through the Seas"
            size.textContent="n/a"
            year.textContent="2026"
            console.log(year.innerText)
            medium.textContent="Procreate and Photoshop"
            artStatement.textContent="In the moments before battle while troops still march inland, is the calm before the storm. Inspired by Washington Crossing the Delaware (1851), one figure carries a flag while the other instructs soldiers forward. Different tints and shades of blue define the fore-, mid-, and background, while the red birds carry forth with them, the color of blood and of love. An innocent party in the same direction and a symbol of better times that await should they make it home."
            featuredPiece.src = art[5]
        }
        else if (CurrentArtwork.replaceAll("%20"," ").includes(art[6])){
            console.log("Onboarding for Project Edison")
            artworkTitle.innerText="Onboarding for Project Edison"
            size.textContent="n/a"
            year.textContent="2026"
            console.log(year.innerText)
            medium.textContent="Adobe Illustrator and Blender"
            artStatement.textContent="On the planet Terra Firma, where Edison’s Cannon is doomed to destroy the world, there is a team doing their best to prevent the tragedy. This brochure sets out the basic information of ‘Project Edison.’ The goal, the provisions and a warm welcom in cool tones of blue and yellow. Working on another poster for the overarching project this brochure belongs to brought me to the color palette. Blue as the sky, white the clouds and yellow for the stars: desaturated to suit CMYK printing. The text boxes are slanted to suit the diagonals of the emblem that defines the in-story government that distributes these pamphlets, and to break up an otherwise very straight composition."
            featuredPiece.src = art[6]
        }
        else if (CurrentArtwork.replaceAll("%20"," ").includes(art[7])){
            console.log("Ashes to Foam")
            artworkTitle.innerText="Ashes to Foam"
            size.textContent="n/a"
            year.textContent="2026"
            console.log(year.innerText)
            medium.textContent="Procreate & Photoshop"
            artStatement.textContent="The Little Mermaid has been told by innumerable authors and no one person tells it the same. Inspired by Hans Christian Anderson’s version of the fable, the mermaid stands between the prince and princess, who’ve only eyes for each other while she withers in the background"
            featuredPiece.src = art[7]
        }
        else if (CurrentArtwork.replaceAll("%20"," ").includes(art[8])){
            console.log("Staccato Blues")
            artworkTitle.innerText="Staccato Blues"
            size.textContent="n/a"
            year.textContent="2026"
            console.log(year.innerText)
            medium.textContent="Adobe Photoshop, Procreate and Blender"
            artStatement.textContent="Considering that stress kills other animals, humans can take a lot of it. It’s not a unique experience to be tapping your foot, or a pen in frustration while trying to get an idea out your mind while it claws at you to stay unknown. The music notes don’t play a particular tune, and don’t follow a register, showing the chaos of a bustling mind, while the notes become shorter, closer together and higher pitch. I rendered the background in 3D, inserting the character after the fact in 2D, giving them more dissonance from the world around them. The colors lean more blue than green to feel somber rather than sickly, and the sky, outdoors and rest, sits a temptation on this workers desktop, as does any distraction when one is forced to give their all to something of little interest."
            featuredPiece.src = art[8]
        }
        else if (CurrentArtwork.replaceAll("%20"," ").includes(art[9])){
            console.log("Logarithmic")
            artworkTitle.innerText="Logarithmic Decay"
            size.textContent="n/a"
            year.textContent="2026"
            console.log(year.innerText)
            medium.textContent="Adobe Photoshop"
            artStatement.textContent="Jinkes, how did we get here?"
            featuredPiece.src = art[9]
        }
    } else{
        CurrentArtwork = ""
        return;
    }
    }

    addEventListener("click", (event) => {
    
})

});

