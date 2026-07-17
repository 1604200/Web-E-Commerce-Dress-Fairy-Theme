/*=========================================
    TUGAS PRAKTEK WEB DEVELOPMENT
    Whimsical Fairy Theme
=========================================*/


const bubbleContainer = document.getElementById("bubble-container");


function createBubble(){

   const bubble = document.createElement("img");

bubble.classList.add("bubble");

bubble.src="https://i.pinimg.com/1200x/9e/18/c8/9e18c8e1f57b1811bf470e52019cf017.jpg";

    const size = Math.random()*60+20;

    bubble.style.width=size+"px";
    bubble.style.height=size+"px";

    bubble.style.left=Math.random()*100+"vw";

    bubble.style.animationDuration=
    (Math.random()*8+10)+"s";

    bubble.style.opacity=
    Math.random()*0.5+0.2;

    bubbleContainer.appendChild(bubble);


    bubble.addEventListener("click",function(e){

        popBubble(e,bubble);

    });


    setTimeout(()=>{

        bubble.remove();

    },18000);

}



/*=========================================
Bubble Generator
=========================================*/

for(let i=0;i<25;i++){

    setTimeout(createBubble,i*300);

}

setInterval(createBubble,900);




/*=========================================
Bubble Pop
=========================================*/

function popBubble(event,bubble){

    bubble.classList.add("pop");

    createSparkle(
        event.clientX,
        event.clientY
    );

    setTimeout(()=>{

        bubble.remove();

    },300);

}





/*=========================================
Sparkle
=========================================*/

function createSparkle(x,y){

    for(let i=0;i<14;i++){

        const spark=document.createElement("div");

        spark.classList.add("spark");

        spark.style.left=x+"px";

        spark.style.top=y+"px";

        document.body.appendChild(spark);


        const angle=Math.random()*360;

        const distance=Math.random()*50+20;

        const dx=Math.cos(angle*Math.PI/180)*distance;

        const dy=Math.sin(angle*Math.PI/180)*distance;


        spark.animate([

            {

                transform:
                "translate(0,0) scale(1)",

                opacity:1

            },

            {

                transform:
                `translate(${dx}px,${dy}px) scale(0)`,

                opacity:0

            }

        ],{

            duration:700,

            easing:"ease-out"

        });


        setTimeout(()=>{

            spark.remove();

        },700);

    }

}




/*=========================================
Scroll Reveal
=========================================*/

const observer=new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{

threshold:.15

}

);



document
.querySelectorAll(

".glass-card,.card"

)

.forEach(el=>{

el.classList.add("fade-up");

observer.observe(el);

});





/*=========================================
Mouse Parallax
=========================================*/

const heroImage=document.querySelector(".hero-image img");

document.addEventListener("mousemove",(e)=>{

let x=(window.innerWidth/2-e.pageX)/40;

let y=(window.innerHeight/2-e.pageY)/40;

heroImage.style.transform=

`translate(${x}px,${y}px)`;

});






/*=========================================
Floating Hero Animation
=========================================*/

setInterval(()=>{

heroImage.animate(

[

{

transform:"translateY(0px)"

},

{

transform:"translateY(-12px)"

},

{

transform:"translateY(0px)"

}

],

{

duration:3500,

iterations:1,

easing:"ease-in-out"

}

);

},3500);







/*=========================================
Navbar Blur on Scroll
=========================================*/

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>40){

header.style.background=

"rgba(255,255,255,.55)";

header.style.backdropFilter="blur(18px)";

}

else{

header.style.background=

"rgba(255,255,255,.25)";

}

});






/*=========================================
Card Hover Sound Effect (Optional)
=========================================*/

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.animate(

[

{

transform:"translateY(0)"

},

{

transform:"translateY(-10px)"

}

],

{

duration:300,

fill:"forwards"

}

);

});

});







/*=========================================
Random Sparkle
=========================================*/

setInterval(()=>{

const sparkle=document.createElement("div");

sparkle.className="spark";

sparkle.style.left=Math.random()*window.innerWidth+"px";

sparkle.style.top=Math.random()*window.innerHeight+"px";

document.body.appendChild(sparkle);

setTimeout(()=>{

sparkle.remove();

},800);

},1200);







/*=========================================
Welcome Animation
=========================================*/

window.onload=()=>{

document.body.animate(

[

{

opacity:0

},

{

opacity:1

}

],

{

duration:1200,

fill:"forwards"

}

);

};





/*=========================================
Console Message
=========================================*/

console.log(

"%c✨ Welcome to Fairy Garden ✨",

"color:#6B8E63;font-size:20px;font-weight:bold;"

);

console.log(

"Created for Tugas Praktek Web Development"

);