document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // GET ALL SLIDES
    // ==========================================

    const slides = {};

    for (let i = 1; i <= 12; i++) {
        slides[i] = document.getElementById(`slide${i}`);
    }


    // ==========================================
    // UNIVERSAL SLIDE NAVIGATION
    // ==========================================

    function showSlide(slideNumber) {

        const selectedSlide = slides[slideNumber];

        if (!selectedSlide) {
            console.error("Slide not found:", slideNumber);
            return;
        }

        document.querySelectorAll(".slide").forEach(slide => {

            slide.hidden = true;
            slide.classList.remove("active");

        });

        selectedSlide.hidden = false;
        selectedSlide.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // ==========================================
    // CONNECT BUTTONS SAFELY
    // ==========================================

    function connectButton(buttonId, slideNumber) {

        const button = document.getElementById(buttonId);

        if (button) {

            button.addEventListener("click", () => {

                showSlide(slideNumber);

            });

        }

    }


    // SLIDE 1 ↔ SLIDE 2

    connectButton("openButton", 2);
    connectButton("backButton", 1);


    // SLIDE 2 → SLIDE 3

    connectButton("wishesNextButton", 3);


    // SLIDE 3 ↔ SLIDE 4

    connectButton("magazineBackButton", 2);
    connectButton("magazineNextButton", 4);


    // SLIDE 4 ↔ SLIDE 5

    connectButton("reasonsBackButton", 3);
    connectButton("reasonsNextButton", 5);


    // SLIDE 5 ↔ SLIDE 6

    connectButton("childhoodBackButton", 4);
    connectButton("childhoodNextButton", 6);


    // SLIDE 6 ↔ SLIDE 7

    connectButton("scrapbookBackButton", 5);
    connectButton("scrapbookNextButton", 7);


    // SLIDE 7 ↔ SLIDE 8

    connectButton("galleryBackButton", 6);
    connectButton("galleryNextButton", 8);


    // SLIDE 8 ↔ SLIDE 9

    connectButton("rakhiBackButton", 7);
    connectButton("rakhiNextButton", 9);


    // SLIDE 9 ↔ SLIDE 10

    connectButton("birthdayBackButton", 8);
    connectButton("birthdayNextButton", 10);


    // SLIDE 10 → SLIDE 9

    connectButton("tributeBackButton", 9);


    // SLIDE 10 → SLIDE 11

    const tributeNextButton =
        document.getElementById("tributeNextButton");

    if (tributeNextButton) {

        tributeNextButton.addEventListener("click", () => {

            if (slides[11]) {

                showSlide(11);

            } else {

                document.getElementById(
                    "tributeStatus"
                ).hidden = false;

            }

        });

    }


    // ==========================================
    // SLIDE 4 — REASON CARD INTERACTIONS
    // ==========================================

    document.querySelectorAll(".reason-card").forEach(card => {

        card.addEventListener("click", () => {

            const isRevealed =
                card.classList.toggle("revealed");

            card.setAttribute(
                "aria-expanded",
                String(isRevealed)
            );

        });

    });


    // ==========================================
    // START WEBSITE
    // ==========================================

    const preview = new URLSearchParams(
        window.location.search
    ).get("slide");

    showSlide(preview === "10" ? 10 : 1);

});



// ==========================================
// SLIDE 10 — GOLDEN PARTICLE HEART
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("tributeHeart");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const w = canvas.width;
    const h = canvas.height;


    // RANDOM PARTICLE GENERATION

    let seed = 27531;

    const rand = () => {

        seed = (
            Math.imul(seed, 1664525) + 1013904223
        ) >>> 0;

        return seed / 4294967296;

    };

    const normal = () => {

        return Math.sqrt(
            -2 * Math.log(Math.max(rand(), 0.00001))
        ) * Math.cos(
            2 * Math.PI * rand()
        );

    };


    // CINEMATIC BLACK BACKGROUND

    ctx.fillStyle = "#050302";

    ctx.fillRect(0, 0, w, h);


    // GOLDEN BACKGROUND GLOW

    const glow = ctx.createRadialGradient(
        w / 2,
        h * 0.50,
        7,
        w / 2,
        h * 0.50,
        h * 0.82
    );

    glow.addColorStop(0, "#643408");
    glow.addColorStop(0.45, "#2b1204");
    glow.addColorStop(1, "#050302");

    ctx.fillStyle = glow;

    ctx.fillRect(0, 0, w, h);


    // HEART SHAPE

    function heart(t) {

        return [

            w / 2 +
            15.5 * 16 * Math.pow(Math.sin(t), 3),

            h * 0.44 -
            13.5 * (

                13 * Math.cos(t) -
                5 * Math.cos(2 * t) -
                2 * Math.cos(3 * t) -
                Math.cos(4 * t)

            )

        ];

    }


    // GOLDEN DUST PARTICLES

    ctx.globalCompositeOperation = "screen";

    for (let i = 0; i < 3500; i++) {

        let [x, y] = heart(
            rand() * Math.PI * 2
        );

        x += normal() * 46;
        y += normal() * 38;

        let r = 0.3 + rand() * 1.15;

        ctx.fillStyle =
            "rgba(232,139,43," +
            (0.04 + rand() * 0.28) +
            ")";

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            r,
            0,
            Math.PI * 2
        );

        ctx.fill();

    }


    // GOLDEN HEART OUTLINE

    ctx.beginPath();

    for (let i = 0; i <= 400; i++) {

        let [x, y] = heart(
            i / 400 * Math.PI * 2
        );

        if (i === 0) {

            ctx.moveTo(x, y);

        } else {

            ctx.lineTo(x, y);

        }

    }

    ctx.closePath();


    // HEART OUTER GLOW

    ctx.lineWidth = 10;
    ctx.strokeStyle = "#ca681956";
    ctx.shadowColor = "#ffb951";
    ctx.shadowBlur = 36;

    ctx.stroke();


    // HEART INNER GLOW

    ctx.lineWidth = 3;
    ctx.strokeStyle = "#ffd38f8c";
    ctx.shadowBlur = 15;

    ctx.stroke();

    ctx.shadowBlur = 0;


    // BRIGHT GOLDEN SPARKLES

    for (let i = 0; i < 10500; i++) {

        let [x, y] = heart(
            rand() * Math.PI * 2
        );

        x += normal() * 9;
        y += normal() * 8;

        const r =
            0.35 + Math.pow(rand(), 4) * 2.7;

        const colors = [
            "#ffbe59",
            "#ffe7a8",
            "#f6a43b",
            "#fff3c1"
        ];

        const selectedColor =
            colors[Math.floor(rand() * 4)];

        const opacity =
            Math.floor(55 + rand() * 193)
                .toString(16)
                .padStart(2, "0");

        ctx.fillStyle =
            selectedColor + opacity;

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            r,
            0,
            Math.PI * 2
        );

        ctx.fill();

    }

    ctx.globalCompositeOperation = "source-over";



    // ==========================================
    // SLIDE 10 — FULLSCREEN VIDEO PLAYER
    // ==========================================

    const cinema =
        document.getElementById("tributeCinema");

    const video =
        document.getElementById("tributeVideo");

    const play =
        document.getElementById("tributePlayButton");

    const label =
        document.getElementById("tributePlayLabel");

    const close =
        document.getElementById("tributeCloseButton");

    const error =
        document.getElementById("tributeVideoError");


    if (!cinema || !video || !play ||
        !label || !close || !error) {

        console.error("Slide 10 video elements not found!");
        return;

    }


    let previousOverflow = "";

    let isOpen = false;

    let hadFullscreen = false;

    let session = 0;



    // ==========================================
    // CLOSE VIDEO AND RETURN TO SLIDE 10
    // ==========================================

    function finish() {

        if (!isOpen) return;

        isOpen = false;

        session++;

        video.pause();

        try {

            video.currentTime = 0;

        } catch (_) {}


        // HIDE FULLSCREEN VIDEO

        cinema.hidden = true;


        // RESTORE NORMAL WEBSITE SCROLLING

        document.body.style.overflow =
            previousOverflow;


        // CHANGE PLAY BUTTON TO WATCH AGAIN

        label.textContent = "WATCH AGAIN";

        play.setAttribute(
            "aria-label",
            "Watch the video again in fullscreen"
        );


        // EXIT FULLSCREEN

        if (

            document.fullscreenElement === cinema ||
            document.fullscreenElement === video

        ) {

            document.exitFullscreen().catch(() => {});

        }


        play.focus({
            preventScroll: true
        });

    }



    // ==========================================
    // PLAY VIDEO — FULLSCREEN
    // ==========================================

    play.addEventListener("click", () => {

        if (isOpen) return;

        isOpen = true;

        const thisSession = ++session;

        hadFullscreen = false;


        // PREVENT BACKGROUND SCROLLING

        previousOverflow =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";


        // SHOW FULLSCREEN PLAYER

        cinema.hidden = false;

        error.hidden = true;


        // RESTART VIDEO FROM BEGINNING

        try {

            video.currentTime = 0;

        } catch (_) {}


        // ENTER NATIVE BROWSER FULLSCREEN

        if (cinema.requestFullscreen) {

            cinema.requestFullscreen()

                .then(() => {

                    if (
                        !isOpen ||
                        thisSession !== session
                    ) {

                        if (
                            document.fullscreenElement === cinema
                        ) {

                            document.exitFullscreen()
                                .catch(() => {});

                        }

                    } else {

                        hadFullscreen = true;

                    }

                })

                .catch(() => {

                    // Full viewport overlay remains
                    // visible if native fullscreen
                    // is unavailable.

                });

        } else if (video.webkitEnterFullscreen) {

            // IOS / SAFARI FALLBACK

            try {

                video.webkitEnterFullscreen();

            } catch (_) {}

        }


        // START ORIGINAL VIDEO WITH AUDIO

        video.play().catch(() => {

            if (isOpen && video.error) {

                error.hidden = false;

            }

        });


        close.focus({
            preventScroll: true
        });

    });



    // ==========================================
    // CLOSE BUTTON
    // ==========================================

    close.addEventListener("click", finish);



    // ==========================================
    // AUTOMATIC RETURN AFTER VIDEO ENDS
    // ==========================================

    video.addEventListener("ended", finish);



    // ==========================================
    // VIDEO ERROR HANDLING
    // ==========================================

    video.addEventListener("error", () => {

        error.hidden = false;

    });



    // ==========================================
    // SAFARI FULLSCREEN EXIT
    // ==========================================

    video.addEventListener(
        "webkitendfullscreen",
        finish
    );



    // ==========================================
    // DETECT EXIT FROM NATIVE FULLSCREEN
    // ==========================================

    document.addEventListener(
        "fullscreenchange",
        () => {

            if (!isOpen) return;

            if (

                document.fullscreenElement === cinema ||
                document.fullscreenElement === video

            ) {

                hadFullscreen = true;

            } else if (

                hadFullscreen &&
                !document.fullscreenElement

            ) {

                finish();

            }

        }
    );



    // ==========================================
    // KEYBOARD CONTROLS
    // ==========================================

    document.addEventListener("keydown", event => {

        // ESCAPE TO CLOSE VIDEO

        if (isOpen && event.key === "Escape") {

            finish();

        }


        // KEEP KEYBOARD FOCUS INSIDE PLAYER

        if (isOpen && event.key === "Tab") {

            if (

                event.shiftKey &&
                document.activeElement === video

            ) {

                event.preventDefault();

                close.focus();

            } else if (

                !event.shiftKey &&
                document.activeElement === close

            ) {

                event.preventDefault();

                video.focus();

            }

        }

    });

});