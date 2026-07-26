/*====================================
        SELECT ELEMENTS
=====================================*/

const envelope = document.getElementById("envelope");
const seal = document.getElementById("seal");
const letterSection = document.getElementById("letterSection");
const typedLetter = document.getElementById("typedLetter");


/*====================================
        LETTER CONTENT
=====================================*/

const letter = `

Hello Ashna kutta,

Happiest 19th Birthday, my prettiest girl. ❤️

Welcome to the last year of being a teenager.

I honestly don't even know where to begin because no matter how much I write, it'll never be enough to tell you how much you mean to me.

You've become such a beautiful part of my life. Thank you for every laugh, every random conversation, every comforting word, and every memory we've created together.

You are genuinely one of the most beautiful souls I've ever known. Not just because of your smile or your pretty face—but because of your heart.

I hope this year brings you everything you've ever prayed for.

I hope every tear you've cried turns into happiness.

I hope every dream you've hidden in your heart slowly becomes your reality.

Never change the person you are.

The world needs more people like you.

Thank you for always showing up.

Thank you for listening.

Thank you for staying.

And thank you for existing.

Distance may separate us sometimes...

Life may become busy...

But you'll always have a special place in my heart.

No matter what happens tomorrow...

Please never forget that someone out there loves you endlessly and silently wishes the very best for you every single day.

I am so lucky to call you my best friend.

Happy Birthday once again, my Shuttumani.

I love you.

Forever and always,

Alli ❤️

`;


/*====================================
      TYPEWRITER EFFECT
=====================================*/

let index = 0;

function typeLetter(){

    if(index < letter.length){

        typedLetter.innerHTML += letter.charAt(index);

        index++;

        setTimeout(typeLetter,35);

    }

}


/*====================================
      OPEN ENVELOPE
=====================================*/

seal.addEventListener("click",function(){

    envelope.classList.add("open");

    setTimeout(function(){

        letterSection.classList.remove("hidden");

        letterSection.classList.add("show");

        window.scrollTo({

            top:letterSection.offsetTop,

            behavior:"smooth"

        });

        typeLetter();

    },1000);

});


/*====================================
      FADE UP ON SCROLL
=====================================*/

const fadeElements=document.querySelectorAll(

'.gallery,.ending'

);

window.addEventListener("scroll",()=>{

fadeElements.forEach(el=>{

const top=el.getBoundingClientRect().top;

if(top<window.innerHeight-100){

el.classList.add("fade-up");

el.classList.add("active");

}

});

});
/*====================================
      FLOATING GOLDEN SPARKLES
=====================================*/

function createSparkle(){

    const sparkle=document.createElement("div");

    sparkle.classList.add("sparkle");

    sparkle.style.left=Math.random()*100+"vw";

    sparkle.style.animationDuration=(4+Math.random()*5)+"s";

    sparkle.style.opacity=Math.random();

    document.body.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },9000);

}

setInterval(createSparkle,350);



/*====================================
      PHOTO LIGHTBOX
=====================================*/

const images=document.querySelectorAll(".photo-card img");

const lightbox=document.createElement("div");

lightbox.id="lightbox";

lightbox.style.cssText=`

position:fixed;
top:0;
left:0;
width:100%;
height:100%;
background:rgba(0,0,0,.92);
display:none;
justify-content:center;
align-items:center;
z-index:9999;
cursor:pointer;

`;

const lightImg=document.createElement("img");

lightImg.style.cssText=`

max-width:85%;
max-height:85%;
border:5px solid gold;
border-radius:12px;
box-shadow:0 0 40px rgba(255,215,0,.45);

`;

lightbox.appendChild(lightImg);

document.body.appendChild(lightbox);

images.forEach(image=>{

image.addEventListener("click",()=>{

lightbox.style.display="flex";

lightImg.src=image.src;

});

});

lightbox.addEventListener("click",()=>{

lightbox.style.display="none";

});



/*====================================
      PHOTO HOVER TILT
=====================================*/

const cards=document.querySelectorAll(".photo-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=(x-rect.width/2)/18;

const rotateX=(rect.height/2-y)/18;

card.style.transform=

`perspective(900px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.05)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateX(0) rotateY(0) scale(1)";

});

});



/*====================================
      ENDING SURPRISE
=====================================*/

const ending=document.querySelector(".ending");

const surprise=document.createElement("p");

surprise.style.cssText=`

font-family:'Dancing Script',cursive;
font-size:42px;
color:gold;
margin-top:50px;
opacity:0;
transition:2s;

`;

surprise.innerHTML="One more thing... ❤️";

ending.appendChild(surprise);

window.addEventListener("scroll",()=>{

const top=ending.getBoundingClientRect().top;

if(top<window.innerHeight-120){

surprise.style.opacity="1";

}

});



/*====================================
      TITLE CHANGE
=====================================*/

const titles=[

"Happy Birthday Ashna ❤️",

"You're Amazing ❤️",

"Forever My Shuttumani ❤️",

"Made With Love ❤️"

];

let titleIndex=0;

setInterval(()=>{

titleIndex++;

if(titleIndex>=titles.length){

titleIndex=0;

}

document.title=titles[titleIndex];

},2500);



/*====================================
      GOLD CURSOR GLOW
=====================================*/

const glow=document.createElement("div");

glow.style.cssText=`

position:fixed;
width:18px;
height:18px;
border-radius:50%;
background:gold;
pointer-events:none;
z-index:99999;
opacity:.45;
filter:blur(6px);

`;

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX-9+"px";

glow.style.top=e.clientY-9+"px";

});



/*====================================
      THANK YOU MESSAGE
=====================================*/

setTimeout(()=>{

console.log(

"❤️ Thank you for making this website for Ashna."

);

},3000);



/*====================================
              END
=====================================*/