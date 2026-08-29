/* ================================= */
/* A NEW JOURNEY BEGINS */
/* ================================= */


/* ================================= */
/* ELEMENTS */
/* ================================= */

const startButton =
    document.getElementById("startButton");

const opening =
    document.getElementById("opening");

const journey =
    document.getElementById("journey");

const finalMessage =
    document.getElementById("finalMessage");

const personalButton =
    document.getElementById("personalButton");

const personalMessage =
    document.getElementById("personalMessage");

const personalText =
    document.getElementById("personalText");

const planets =
    document.querySelectorAll(".planet");

const journeySpace =
    document.querySelector(".journey-space");

const messageBox =
    document.getElementById("messageBox");

const closeMessage =
    document.getElementById("closeMessage");

const messageIcon =
    document.getElementById("messageIcon");

const messageTitle =
    document.getElementById("messageTitle");

const messageText =
    document.getElementById("messageText");

const progressText =
    document.getElementById("progressText");

const progressFill =
    document.getElementById("progressFill");

const galaxyStars =
    document.getElementById("galaxyStars");


/* ================================= */
/* MUSIC */
/* ================================= */

const music1 =
    document.getElementById("music1");

const music2 =
    document.getElementById("music2");


/* ================================= */
/* MUSIC 1 */
/* OPENING + JOURNEY */
/* ================================= */

function playMusic1() {

    console.log(
        "Mencoba memainkan Lagu 1..."
    );


    if (!music1) {

        console.error(
            "❌ music1 tidak ditemukan!"
        );

        return;

    }


    /* Matikan Lagu 2 */

    if (music2) {

        music2.pause();

        music2.currentTime = 0;

    }


    /* Atur volume */

    music1.volume = 0.5;


    /* Mulai Lagu 1 */

    music1.play()
        .then(() => {

            console.log(
                "✅ LAGU 1 BERHASIL DIPUTAR"
            );

        })
        .catch((error) => {

            console.error(
                "❌ LAGU 1 GAGAL DIPUTAR:",
                error
            );

        });

}


/* ================================= */
/* MUSIC 2 */
/* FINAL MESSAGE */
/* ================================= */

function playMusic2() {

    console.log(
        "Mencoba memainkan Lagu 2..."
    );


    if (!music2) {

        console.error(
            "❌ music2 tidak ditemukan!"
        );

        return;

    }


    /* Matikan Lagu 1 */

    if (music1) {

        music1.pause();

        music1.currentTime = 0;

    }


    /* Atur volume */

    music2.volume = 0.5;


    /* Mulai dari awal */

    music2.currentTime = 0;


    /* Mulai Lagu 2 */

    music2.play()
        .then(() => {

            console.log(
                "✅ LAGU 2 BERHASIL DIPUTAR"
            );

        })
        .catch((error) => {

            console.error(
                "❌ LAGU 2 GAGAL DIPUTAR:",
                error
            );

        });

}


/* ================================= */
/* STATE */
/* ================================= */

let visitedPlanets =
    new Set();

let currentPlanet =
    null;


/* ================================= */
/* PLANET MESSAGES */
/* ================================= */

const messages = {

    past: {

        icon: "🪐",

        title: "The Beginning",

        text:
            "Every journey begins with a first step. And this is where your new journey starts."

    },


    present: {

        icon: "🌍",

        title: "You Made It",

        text:
            "Congratulations! You made it into university. All your hard work has finally brought you here."

    },


    future: {

        icon: "⭐",

        title: "The Future",

        text:
            "A new chapter is waiting for you. May your university journey be filled with wonderful experiences and unforgettable memories."

    }

};


/* ================================= */
/* START JOURNEY */
/* ================================= */

startButton.addEventListener(
    "click",
    () => {


        /* ================================= */
        /* PUTAR LAGU 1 */
        /* ================================= */

        playMusic1();


        /* ================================= */
        /* PINDAH HALAMAN */
        /* ================================= */

        opening.classList.remove(
            "active"
        );

        journey.classList.add(
            "active"
        );

    }
);


/* ================================= */
/* PLANET CLICK */
/* ================================= */

planets.forEach(
    (planet) => {

        planet.addEventListener(
            "click",
            () => {

                const type =
                    planet.dataset.message;


                /* ================================= */
                /* CHECK UNLOCK */
                /* ================================= */

                if (
                    !canVisitPlanet(type)
                ) {

                    return;

                }


                /* ================================= */
                /* CAMERA */
                /* ================================= */

                journeySpace.classList.remove(
                    "focus-one",
                    "focus-two",
                    "focus-three"
                );


                if (
                    type === "past"
                ) {

                    journeySpace.classList.add(
                        "focus-one"
                    );

                }


                if (
                    type === "present"
                ) {

                    journeySpace.classList.add(
                        "focus-two"
                    );

                }


                if (
                    type === "future"
                ) {

                    journeySpace.classList.add(
                        "focus-three"
                    );

                }


                /* ================================= */
                /* MESSAGE */
                /* ================================= */

                const message =
                    messages[type];


                messageIcon.textContent =
                    message.icon;


                messageTitle.textContent =
                    message.title;


                messageText.textContent =
                    message.text;


                messageBox.classList.add(
                    "show"
                );


                /* ================================= */
                /* VISITED */
                /* ================================= */

                visitedPlanets.add(
                    type
                );


                currentPlanet =
                    planet;


                planet.classList.add(
                    "visited"
                );


                updateProgress();

            }
        );

    }
);


/* ================================= */
/* CHECK PLANET ORDER */
/* ================================= */

function canVisitPlanet(
    type
) {


    /* PAST */

    if (
        type === "past"
    ) {

        return true;

    }


    /* PRESENT */

    if (
        type === "present"
    ) {

        return visitedPlanets.has(
            "past"
        );

    }


    /* FUTURE */

    if (
        type === "future"
    ) {

        return visitedPlanets.has(
            "present"
        );

    }


    return false;

}


/* ================================= */
/* UPDATE PROGRESS */
/* ================================= */

function updateProgress() {

    const total =
        visitedPlanets.size;


    progressText.textContent =
        `${total} / 3`;


    const percentage =
        (total / 3) * 100;


    progressFill.style.width =
        `${percentage}%`;


    /* ================================= */
    /* SEMUA PLANET SELESAI */
    /* ================================= */

    if (
        total === 3
    ) {


        setTimeout(
            () => {


                /* ================================= */
                /* PINDAH KE FINAL MESSAGE */
                /* ================================= */

                journey.classList.remove(
                    "active"
                );


                finalMessage.classList.add(
                    "active"
                );


                /* ================================= */
                /* GANTI LAGU */
                /* ================================= */

                playMusic2();


            },
            1200
        );

    }

}


/* ================================= */
/* CLOSE MESSAGE */
/* ================================= */

closeMessage.addEventListener(
    "click",
    () => {

        messageBox.classList.remove(
            "show"
        );


        journeySpace.classList.remove(
            "focus-one",
            "focus-two",
            "focus-three"
        );

    }
);


/* ================================= */
/* GALAXY STARS */
/* ================================= */

if (
    galaxyStars
) {


    for (
        let i = 0;
        i < 250;
        i++
    ) {


        const star =
            document.createElement(
                "div"
            );


        star.classList.add(
            "galaxy-star"
        );


        const x =
            Math.random() * 100;


        const y =
            Math.random() * 100;


        const size =
            Math.random() * 2 + 1;


        star.style.left =
            `${x}%`;


        star.style.top =
            `${y}%`;


        star.style.width =
            `${size}px`;


        star.style.height =
            `${size}px`;


        star.style.animationDelay =
            `${Math.random() * 5}s`;


        galaxyStars.appendChild(
            star
        );

    }

}


/* ================================= */
/* ONE LAST MESSAGE */
/* ================================= */

personalButton.addEventListener(
    "click",
    () => {


        finalMessage.classList.remove(
            "active"
        );


        personalMessage.classList.add(
            "active"
        );


        personalText.textContent =
`Selamat eww, untuk perjalanan yang baru dimulai,
Selamat juga ew, karena sudah sampe di titik "TUA" karena sudah kuliah.

Ini baru awal dari perjalanan yang panjang ew, nanti akan ada hal baru yang bisa kau temui, banyak pengalaman yang mungkin sebelumnya belum pernah dibayangkan, dan pasti nanti akan ada banyak cerita yang kau bawa pulang, entah ceritanya nanti diceritakan ke keluarga, ke teman atau MUNAHAR.

Dan semoga bisa menikmati setiap prosesnya. Jangan terlalu takut nanti kalau ada hari-hari yang terasa sulit, karena ada MUNAHAR dan teman-teman yang lain dan mungkin saya yang siap membantu nantinya.

Terus belajar dan terus berkembang (pemikirannya), dan jangan lupa menikmati hal-hal kecil di setiap perjalanan.

Semoga perjalanan di dunia perkuliahan menjadi salah satu perjalanan terbaik dalam hidup.

AMINNNN

GOOD LUCK, TRAVELER (anjayy)`;

    }
);