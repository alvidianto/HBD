/* =========================================
   PROJECT AURORA
   SCRIPT.JS PART 1A

   Galaxy + Loading System
========================================= */


// ===============================
// STAR GALAXY CANVAS
// ===============================


const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");


let stars = [];

function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);



function createStars(){

    stars = [];

    for(let i = 0; i < 250; i++){

        stars.push({

            x:Math.random()*canvas.width,

            y:Math.random()*canvas.height,

            size:Math.random()*2,

            speed:Math.random()*0.5+0.1,

            opacity:Math.random()

        });

    }

}


createStars();



function animateStars(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    stars.forEach(star=>{


        ctx.beginPath();


        ctx.fillStyle =
        `rgba(255,255,255,${star.opacity})`;


        ctx.arc(

            star.x,

            star.y,

            star.size,

            0,

            Math.PI*2

        );


        ctx.fill();



        star.y += star.speed;



        if(star.y > canvas.height){

            star.y = 0;

        }


    });


    requestAnimationFrame(
        animateStars
    );


}


animateStars();




// ===============================
// WEB AUDIO EFFECT
// ===============================


const audioContext =
new AudioContext();



function beep(
    frequency,
    duration
){

    const oscillator =
    audioContext.createOscillator();


    const gain =
    audioContext.createGain();



    oscillator.type="sine";


    oscillator.frequency.value=
    frequency;



    gain.gain.value=.08;



    oscillator.connect(gain);

    gain.connect(
        audioContext.destination
    );



    oscillator.start();



    oscillator.stop(
        audioContext.currentTime+
        duration
    );

}





// ===============================
// LOADING SYSTEM
// ===============================


let progress = 0;


const progressBar =
document.querySelector(
".progress-bar"
);


const percent =
document.querySelector(
".percent"
);



function loading(){


    progress++;


    progressBar.style.width =
    progress+"%";


    percent.innerHTML =
    progress+"%";



    if(progress % 10 === 0){

        beep(500,0.08);

    }



    if(progress >=100){


        clearInterval(
            loader
        );


        beep(900,0.3);



        setTimeout(()=>{


            document
            .getElementById("loading")
            .classList.add("hidden");


            document
            .getElementById("scanner")
            .style.opacity="1";


            document
            .getElementById("scanner")
            .style.pointerEvents=
            "auto";


            startScanner();



        },1000);


    }


}



const loader =
setInterval(
    loading,
    40
);

/* =========================================
   PROJECT AURORA
   SCRIPT.JS PART 1B

   AI Scanner + Terminal + Glitch
========================================= */


// ===============================
// AI SCANNER SYSTEM
// ===============================


const terminal =
document.getElementById("terminal");


const nameText =
document.getElementById("name");


const statusText =
document.getElementById("status");


const birthdayText =
document.getElementById("birthday");




function typeText(element,text,speed=50){

    element.innerHTML="";

    let i=0;


    let typing =
    setInterval(()=>{


        element.innerHTML += text[i];


        i++;


        if(i >= text.length){

            clearInterval(typing);

        }


    },speed);

}




function startScanner(){


    beep(700,0.15);


    setTimeout(()=>{


        typeText(
            terminal,
            "Searching user identity...\n\n"
            +"Connecting database...\n\n"
            +"Scanning memories..."
        );


    },500);



    setTimeout(()=>{


        beep(800,0.15);


        nameText.innerHTML =
        "Zahra";


        statusText.innerHTML =
        "Birthday Detected";


        birthdayText.innerHTML =
        "SUCCESS";


    },4000);



    setTimeout(()=>{


        terminal.innerHTML +=

        "\n\n✔ Identity Found"
        +
        "\n✔ Birthday Protocol Activated";


        beep(1000,0.25);


    },5000);



    setTimeout(()=>{


        showMessage();


    },7000);



}




// ===============================
// GLITCH MESSAGE
// ===============================


function showMessage(){


    const message =
    document.getElementById(
        "message"
    );


    const glitch =
    document.getElementById(
        "glitch"
    );



    glitch.setAttribute(
        "data-text",
        "THERE'S SOMEONE SPECIAL TODAY"
    );



    message.style.opacity="1";

    message.style.pointerEvents=
    "auto";



    beep(1200,0.4);



}





// ===============================
// CONTINUE BUTTON
// ===============================


const button =
document.getElementById(
    "continue"
);



button.addEventListener(
"click",
()=>{


    beep(600,0.15);



    alert(
        "Next scene loading..."
    );


});
