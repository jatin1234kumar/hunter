// ============================================================
// THE HUNTER
// Slow Spider vs Fly
// ============================================================

const canvas = document.getElementById("creatureCanvas");
const ctx = canvas.getContext("2d");


// ============================================================
// CANVAS
// ============================================================

let width = window.innerWidth;
let height = window.innerHeight;

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// ============================================================
// MOUSE / FLY
// ============================================================

const mouse = {
    x: width / 2,
    y: height / 2
};


// Detect mouse movement
window.addEventListener("mousemove", (event) => {

    mouse.x = event.clientX;
    mouse.y = event.clientY;

    // If the spider has caught the fly,
    // moving the fly far enough wakes the spider up.
    if (creature.caught) {

        const dx = mouse.x - creature.lastCatchX;
        const dy = mouse.y - creature.lastCatchY;

        const distance = Math.sqrt(
            dx * dx + dy * dy
        );

        if (distance > 80) {
            creature.caught = false;
        }
    }
});


// ============================================================
// CREATE FLY CURSOR
// ============================================================

const spiderCursor =
    document.getElementById("spiderCursor");


// Replace the old spider cursor
// with a small fly.

spiderCursor.innerHTML = `
    <div class="fly">

        <div class="fly-wing fly-wing-left"></div>
        <div class="fly-wing fly-wing-right"></div>

        <div class="fly-body">
            <div class="fly-eye fly-eye-left"></div>
            <div class="fly-eye fly-eye-right"></div>
        </div>

        <div class="fly-leg fly-leg-1"></div>
        <div class="fly-leg fly-leg-2"></div>
        <div class="fly-leg fly-leg-3"></div>
        <div class="fly-leg fly-leg-4"></div>

    </div>
`;


// ============================================================
// FLY CURSOR STYLE
// ============================================================

const flyStyle = document.createElement("style");

flyStyle.textContent = `

#spiderCursor {
    width: 34px !important;
    height: 34px !important;

    pointer-events: none !important;

    transform:
        translate(-50%, -50%) !important;

    z-index: 1000 !important;
}


.fly {
    position: absolute;

    width: 30px;
    height: 30px;

    left: 50%;
    top: 50%;

    transform:
        translate(-50%, -50%);

    filter:
        drop-shadow(
            0 0 6px
            rgba(255,255,255,0.8)
        );
}


/* Fly body */

.fly-body {
    position: absolute;

    width: 7px;
    height: 17px;

    left: 50%;
    top: 50%;

    transform:
        translate(-50%, -50%);

    border-radius: 50%;

    background:
        linear-gradient(
            to bottom,
            #ffffff,
            #999999
        );

    box-shadow:
        0 0 7px
        rgba(255,255,255,0.7);

    z-index: 5;
}


/* Fly eyes */

.fly-eye {
    position: absolute;

    width: 3px;
    height: 3px;

    border-radius: 50%;

    background: #ff3030;

    top: 2px;

    box-shadow:
        0 0 5px #ff0000;
}

.fly-eye-left {
    left: 0px;
}

.fly-eye-right {
    right: 0px;
}


/* Wings */

.fly-wing {
    position: absolute;

    width: 14px;
    height: 9px;

    top: 7px;

    background:
        rgba(255,255,255,0.20);

    border:
        1px solid
        rgba(255,255,255,0.65);

    border-radius:
        70% 30% 70% 30%;

    backdrop-filter: blur(2px);
}


.fly-wing-left {
    right: 14px;

    transform:
        rotate(-25deg);
}


.fly-wing-right {
    left: 14px;

    transform:
        rotate(25deg)
        scaleX(-1);
}


/* Fly legs */

.fly-leg {
    position: absolute;

    width: 10px;
    height: 1px;

    top: 50%;

    background: #ffffff;

    transform-origin: left center;

    opacity: 0.8;
}


.fly-leg-1 {
    left: 13px;
    transform: rotate(25deg);
}

.fly-leg-2 {
    left: 13px;
    transform: rotate(-25deg);
}

.fly-leg-3 {
    left: 13px;
    transform: rotate(155deg);
}

.fly-leg-4 {
    left: 13px;
    transform: rotate(-155deg);
}

`;

document.head.appendChild(flyStyle);


// ============================================================
// FLY POSITION
// ============================================================

let flyX = mouse.x;
let flyY = mouse.y;


// Smooth fly movement

function updateFly() {

    flyX +=
        (mouse.x - flyX) * 0.35;

    flyY +=
        (mouse.y - flyY) * 0.35;

    spiderCursor.style.left =
        flyX + "px";

    spiderCursor.style.top =
        flyY + "px";

    requestAnimationFrame(updateFly);
}

updateFly();


// ============================================================
// SPIDER CREATURE
// ============================================================

const creature = {

    // Starting position
    x: width * 0.72,
    y: height * 0.48,

    // Direction spider is facing
    rotation: 0,

    // Walking animation
    walkCycle: 0,

    // Very slow chase
    followSpeed: 0.012,

    // Head
    headX: 0,
    headY: 0,

    // Mouth
    mouthX: 0,
    mouthY: 0,

    // Is spider currently eating?
    caught: false,

    // Position where catch happened
    lastCatchX: 0,
    lastCatchY: 0,

    // Eating animation
    eatingTime: 0,

    // Body bob
    bob: 0
};


// ============================================================
// SPIDER BODY NODES
// ============================================================

const nodes = [];

const nodeCount = 50;

for (let i = 0; i < nodeCount; i++) {

    const angle =
        (Math.PI * 2 / nodeCount) * i;

    const radius =
        40 + Math.random() * 95;

    nodes.push({

        angle: angle,

        radius: radius,

        x: 0,
        y: 0,

        size:
            Math.random() * 2 + 1,

        offset:
            Math.random() * Math.PI * 2
    });
}


// ============================================================
// SPIDER LEGS
// ============================================================

const legs = [];

for (let i = 0; i < 8; i++) {

    legs.push({

        side:
            i < 4 ? -1 : 1,

        position:
            i % 4,

        length:
            145 + Math.random() * 60,

        phase:
            i * Math.PI / 2,

        footX: 0,
        footY: 0
    });
}


// ============================================================
// TRAIL
// ============================================================

const trail = [];

const maxTrail = 28;


// ============================================================
// UPDATE SPIDER
// ============================================================

function updateCreature(time) {

    const dx =
        flyX - creature.x;

    const dy =
        flyY - creature.y;

    const distance =
        Math.sqrt(
            dx * dx +
            dy * dy
        );


    // ========================================================
    // HEAD ALWAYS LOOKS TOWARD FLY
    // ========================================================

    const targetAngle =
        Math.atan2(dy, dx);


    let angleDifference =
        targetAngle -
        creature.rotation;


    while (angleDifference > Math.PI) {
        angleDifference -= Math.PI * 2;
    }

    while (angleDifference < -Math.PI) {
        angleDifference += Math.PI * 2;
    }


    creature.rotation +=
        angleDifference * 0.07;


    // ========================================================
    // MOUTH POSITION
    // ========================================================

    /*
        Body
          |
          |
        Head
          |
        Mouth  <--- fly must reach here
    */

    const headDistance = 62;

    const mouthDistance = 88;


    creature.headX =
        creature.x +
        Math.cos(creature.rotation) *
        headDistance;


    creature.headY =
        creature.y +
        Math.sin(creature.rotation) *
        headDistance;


    creature.mouthX =
        creature.x +
        Math.cos(creature.rotation) *
        mouthDistance;


    creature.mouthY =
        creature.y +
        Math.sin(creature.rotation) *
        mouthDistance;


    // ========================================================
    // CATCH DETECTION
    // ========================================================

    const mouthDX =
        flyX - creature.mouthX;

    const mouthDY =
        flyY - creature.mouthY;

    const mouthDistanceToFly =
        Math.sqrt(
            mouthDX * mouthDX +
            mouthDY * mouthDY
        );


    /*
        When the mouth gets close enough
        to the fly, catch it.
    */

    if (
        !creature.caught &&
        mouthDistanceToFly < 24
    ) {

        creature.caught = true;

        creature.lastCatchX = mouse.x;
        creature.lastCatchY = mouse.y;

        creature.eatingTime = 0;
    }


    // ========================================================
    // CHASING
    // ========================================================

    if (!creature.caught) {

        /*
            IMPORTANT:

            The spider does NOT chase the fly directly.

            Instead, it moves toward a position where
            its MOUTH will reach the fly.

            This makes the mouth catch the cursor.
        */

        const targetBodyX =
            flyX -
            Math.cos(creature.rotation) *
            mouthDistance;


        const targetBodyY =
            flyY -
            Math.sin(creature.rotation) *
            mouthDistance;


        const targetDX =
            targetBodyX -
            creature.x;


        const targetDY =
            targetBodyY -
            creature.y;


        /*
            Slow movement.

            0.012 = slow stalking movement.
        */

        creature.x +=
            targetDX *
            creature.followSpeed;


        creature.y +=
            targetDY *
            creature.followSpeed;


        // Walking animation

        creature.walkCycle +=
            0.11 +
            Math.min(
                distance / 1000,
                0.12
            );


    } else {

        // ====================================================
        // CAUGHT
        // ====================================================

        /*
            STOP MOVING.

            The spider stays exactly where
            its mouth is touching the fly.
        */

        creature.eatingTime += 0.1;


        // Stop walking

        creature.walkCycle += 0.025;


        // Very small eating movement

        creature.bob =
            Math.sin(
                creature.eatingTime * 3
            ) * 1.5;
    }


    // ========================================================
    // BODY BOB
    // ========================================================

    if (!creature.caught) {

        creature.bob =
            Math.sin(
                creature.walkCycle * 2
            ) * 3;
    }


    // ========================================================
    // UPDATE BODY NODES
    // ========================================================

    nodes.forEach((node) => {

        const breathing =
            Math.sin(
                time * 0.002 +
                node.offset
            ) * 5;


        const radius =
            node.radius +
            breathing;


        node.x =
            creature.x +
            Math.cos(
                node.angle +
                creature.rotation
            ) *
            radius;


        node.y =
            creature.y +
            Math.sin(
                node.angle +
                creature.rotation
            ) *
            radius +
            creature.bob;
    });


    // ========================================================
    // UPDATE LEGS
    // ========================================================

    legs.forEach((leg, index) => {

        updateLeg(
            leg,
            index
        );
    });


    // ========================================================
    // TRAIL
    // ========================================================

    if (!creature.caught) {

        trail.push({
            x: creature.x,
            y: creature.y
        });

        if (trail.length > maxTrail) {
            trail.shift();
        }
    }
}


// ============================================================
// UPDATE LEG
// ============================================================

function updateLeg(leg, index) {

    const side =
        leg.side;

    const position =
        leg.position;


    // Angle of leg

    const legAngle =
        creature.rotation +
        side *
        (
            0.35 +
            position * 0.35
        );


    // Body connection

    const startDistance = 30;


    const startX =
        creature.x +
        Math.cos(legAngle) *
        startDistance;


    const startY =
        creature.y +
        Math.sin(legAngle) *
        startDistance;


    // Walking movement

    let walking =
        Math.sin(
            creature.walkCycle +
            leg.phase
        );


    // Stop major movement when caught

    if (creature.caught) {

        walking *= 0.15;
    }


    // Foot position

    const footOffset =
        walking * 25;


    const targetFootX =
        creature.x +
        Math.cos(legAngle) *
        (
            leg.length +
            footOffset
        );


    const targetFootY =
        creature.y +
        Math.sin(legAngle) *
        (
            leg.length +
            footOffset
        );


    // Lift foot

    const lift =
        Math.max(
            0,
            walking
        ) * 15;


    leg.footX =
        targetFootX;


    leg.footY =
        targetFootY -
        lift;
}


// ============================================================
// DRAW TRAIL
// ============================================================

function drawTrail() {

    for (
        let i = 1;
        i < trail.length;
        i++
    ) {

        const previous =
            trail[i - 1];

        const current =
            trail[i];


        const alpha =
            (i / trail.length) *
            0.12;


        ctx.beginPath();

        ctx.moveTo(
            previous.x,
            previous.y
        );

        ctx.lineTo(
            current.x,
            current.y
        );


        ctx.strokeStyle =
            `rgba(
                255,
                30,
                30,
                ${alpha}
            )`;

        ctx.lineWidth = 1;

        ctx.stroke();
    }
}


// ============================================================
// DRAW LEGS
// ============================================================

function drawLegs() {

    legs.forEach((leg) => {

        const side =
            leg.side;

        const position =
            leg.position;


        const angle =
            creature.rotation +
            side *
            (
                0.35 +
                position * 0.35
            );


        // Start

        const startX =
            creature.x +
            Math.cos(angle) *
            30;


        const startY =
            creature.y +
            Math.sin(angle) *
            30 +
            creature.bob;


        // Knee

        const walking =
            Math.sin(
                creature.walkCycle +
                leg.phase
            );


        const midDistance =
            80 +
            walking * 10;


        const bendDirection =
            side * 35;


        const kneeX =
            creature.x +
            Math.cos(angle) *
            midDistance +
            Math.cos(
                angle + Math.PI / 2
            ) *
            bendDirection;


        const kneeY =
            creature.y +
            Math.sin(angle) *
            midDistance +
            Math.sin(
                angle + Math.PI / 2
            ) *
            bendDirection;


        // ====================================================
        // FIRST LEG
        // ====================================================

        ctx.beginPath();

        ctx.moveTo(
            startX,
            startY
        );

        ctx.lineTo(
            kneeX,
            kneeY
        );


        ctx.strokeStyle =
            "rgba(255,255,255,0.75)";

        ctx.lineWidth = 1.3;

        ctx.stroke();


        // ====================================================
        // SECOND LEG
        // ====================================================

        ctx.beginPath();

        ctx.moveTo(
            kneeX,
            kneeY
        );

        ctx.lineTo(
            leg.footX,
            leg.footY
        );


        ctx.strokeStyle =
            "rgba(255,255,255,0.55)";

        ctx.lineWidth = 1;

        ctx.stroke();


        // ====================================================
        // KNEE
        // ====================================================

        ctx.beginPath();

        ctx.arc(
            kneeX,
            kneeY,
            3,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            "#ffffff";

        ctx.shadowColor =
            "#ffffff";

        ctx.shadowBlur = 8;

        ctx.fill();

        ctx.shadowBlur = 0;


        // ====================================================
        // FOOT
        // ====================================================

        ctx.beginPath();

        ctx.arc(
            leg.footX,
            leg.footY,
            2,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            "#ffffff";

        ctx.fill();


        // ====================================================
        // CLAW
        // ====================================================

        const clawAngle =
            angle +
            side * 0.3;


        const clawLength = 14;


        ctx.beginPath();

        ctx.moveTo(
            leg.footX,
            leg.footY
        );

        ctx.lineTo(
            leg.footX +
            Math.cos(clawAngle) *
            clawLength,

            leg.footY +
            Math.sin(clawAngle) *
            clawLength
        );


        ctx.strokeStyle =
            "rgba(255,255,255,0.5)";

        ctx.lineWidth = 0.8;

        ctx.stroke();

    });
}


// ============================================================
// DRAW BODY NETWORK
// ============================================================

function drawBodyNetwork() {

    for (
        let i = 0;
        i < nodes.length;
        i++
    ) {

        const a =
            nodes[i];


        for (
            let j = i + 1;
            j < nodes.length;
            j++
        ) {

            const b =
                nodes[j];


            const dx =
                a.x - b.x;

            const dy =
                a.y - b.y;


            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );


            if (distance < 70) {

                const opacity =
                    1 -
                    distance / 70;


                ctx.beginPath();

                ctx.moveTo(
                    a.x,
                    a.y
                );

                ctx.lineTo(
                    b.x,
                    b.y
                );


                ctx.strokeStyle =
                    `rgba(
                        255,
                        255,
                        255,
                        ${opacity * 0.28}
                    )`;

                ctx.lineWidth = 0.7;

                ctx.stroke();
            }
        }
    }


    // Nodes

    nodes.forEach((node) => {

        ctx.beginPath();

        ctx.arc(
            node.x,
            node.y,
            node.size,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            "rgba(255,255,255,0.65)";

        ctx.fill();
    });
}


// ============================================================
// DRAW SPIDER BODY
// ============================================================

function drawBody() {

    const bodyX =
        creature.x;

    const bodyY =
        creature.y +
        creature.bob;


    // ========================================================
    // BELLY
    // ========================================================

    ctx.save();

    ctx.translate(
        bodyX,
        bodyY
    );

    ctx.rotate(
        creature.rotation
    );


    ctx.beginPath();

    ctx.ellipse(
        0,
        0,
        58,
        42,
        0,
        0,
        Math.PI * 2
    );


    ctx.strokeStyle =
        "rgba(255,255,255,0.5)";

    ctx.lineWidth = 1.2;

    ctx.stroke();


    // Body internal lines

    for (
        let i = -2;
        i <= 2;
        i++
    ) {

        ctx.beginPath();

        ctx.moveTo(
            -40,
            i * 12
        );

        ctx.lineTo(
            40,
            i * 12
        );


        ctx.strokeStyle =
            "rgba(255,255,255,0.12)";

        ctx.lineWidth = 0.7;

        ctx.stroke();
    }


    ctx.restore();


    // ========================================================
    // HEAD
    // ========================================================

    ctx.beginPath();

    ctx.arc(
        creature.headX,
        creature.headY,
        27,
        0,
        Math.PI * 2
    );


    ctx.strokeStyle =
        "rgba(255,255,255,0.7)";

    ctx.lineWidth = 1.4;

    ctx.stroke();


    // ========================================================
    // NECK
    // ========================================================

    ctx.beginPath();

    ctx.moveTo(
        creature.x +
        Math.cos(
            creature.rotation
        ) * 35,

        creature.y +
        Math.sin(
            creature.rotation
        ) * 35
    );


    ctx.lineTo(
        creature.headX,
        creature.headY
    );


    ctx.strokeStyle =
        "rgba(255,255,255,0.35)";

    ctx.lineWidth = 2;

    ctx.stroke();


    // ========================================================
    // HEAD GLOW
    // ========================================================

    const glow =
        ctx.createRadialGradient(
            creature.headX,
            creature.headY,
            0,
            creature.headX,
            creature.headY,
            55
        );


    glow.addColorStop(
        0,
        "rgba(255,0,0,0.25)"
    );

    glow.addColorStop(
        1,
        "rgba(255,0,0,0)"
    );


    ctx.beginPath();

    ctx.arc(
        creature.headX,
        creature.headY,
        55,
        0,
        Math.PI * 2
    );


    ctx.fillStyle =
        glow;

    ctx.fill();


    // ========================================================
    // MOUTH
    // ========================================================

    drawMouth();
}


// ============================================================
// DRAW MOUTH
// ============================================================

function drawMouth() {

    const angle =
        creature.rotation;


    /*
        Mouth opens toward the fly.

        The mouth point is exactly where
        the fly gets caught.
    */


    const mouthX =
        creature.mouthX;


    const mouthY =
        creature.mouthY;


    // Mouth opening size

    let opening = 10;


    // When eating, mouth moves slightly

    if (creature.caught) {

        opening =
            10 +
            Math.sin(
                creature.eatingTime * 3
            ) * 2;
    }


    // ========================================================
    // UPPER JAW
    // ========================================================

    const upperX =
        mouthX -
        Math.cos(
            angle + 0.45
        ) *
        opening;


    const upperY =
        mouthY -
        Math.sin(
            angle + 0.45
        ) *
        opening;


    // ========================================================
    // LOWER JAW
    // ========================================================

    const lowerX =
        mouthX -
        Math.cos(
            angle - 0.45
        ) *
        opening;


    const lowerY =
        mouthY -
        Math.sin(
            angle - 0.45
        ) *
        opening;


    // Draw upper jaw

    ctx.beginPath();

    ctx.moveTo(
        creature.headX +
        Math.cos(angle) * 18,

        creature.headY +
        Math.sin(angle) * 18
    );

    ctx.lineTo(
        upperX,
        upperY
    );


    ctx.strokeStyle =
        creature.caught
            ? "#ff3030"
            : "rgba(255,255,255,0.8)";

    ctx.lineWidth = 1.5;

    ctx.stroke();


    // Draw lower jaw

    ctx.beginPath();

    ctx.moveTo(
        creature.headX +
        Math.cos(angle) * 18,

        creature.headY +
        Math.sin(angle) * 18
    );

    ctx.lineTo(
        lowerX,
        lowerY
    );


    ctx.strokeStyle =
        creature.caught
            ? "#ff3030"
            : "rgba(255,255,255,0.8)";

    ctx.lineWidth = 1.5;

    ctx.stroke();


    // ========================================================
    // MOUTH TIP
    // ========================================================

    ctx.beginPath();

    ctx.arc(
        mouthX,
        mouthY,
        3,
        0,
        Math.PI * 2
    );


    ctx.fillStyle =
        creature.caught
            ? "#ff2020"
            : "#ffffff";


    ctx.shadowColor =
        "#ff0000";

    ctx.shadowBlur =
        creature.caught
            ? 15
            : 0;


    ctx.fill();

    ctx.shadowBlur = 0;
}


// ============================================================
// DRAW EYES
// ============================================================

function drawEyes() {

    const angle =
        creature.rotation;


    const leftX =
        creature.headX +
        Math.cos(
            angle - 0.4
        ) * 11;


    const leftY =
        creature.headY +
        Math.sin(
            angle - 0.4
        ) * 11;


    const rightX =
        creature.headX +
        Math.cos(
            angle + 0.4
        ) * 11;


    const rightY =
        creature.headY +
        Math.sin(
            angle + 0.4
        ) * 11;


    drawEye(
        leftX,
        leftY
    );


    drawEye(
        rightX,
        rightY
    );
}


// ============================================================
// DRAW EYE
// ============================================================

function drawEye(x, y) {

    // Glow

    const glow =
        ctx.createRadialGradient(
            x,
            y,
            0,
            x,
            y,
            20
        );


    glow.addColorStop(
        0,
        "rgba(255,0,0,0.9)"
    );


    glow.addColorStop(
        0.3,
        "rgba(255,0,0,0.25)"
    );


    glow.addColorStop(
        1,
        "rgba(255,0,0,0)"
    );


    ctx.beginPath();

    ctx.arc(
        x,
        y,
        20,
        0,
        Math.PI * 2
    );


    ctx.fillStyle =
        glow;

    ctx.fill();


    // Actual eye

    ctx.beginPath();

    ctx.arc(
        x,
        y,
        4,
        0,
        Math.PI * 2
    );


    ctx.fillStyle =
        "#ff2020";


    ctx.shadowColor =
        "#ff0000";

    ctx.shadowBlur = 15;

    ctx.fill();

    ctx.shadowBlur = 0;
}


// ============================================================
// CURSOR CONNECTION
// ============================================================

function drawCursorConnection() {

    if (creature.caught) {
        return;
    }


    const dx =
        flyX -
        creature.mouthX;


    const dy =
        flyY -
        creature.mouthY;


    const distance =
        Math.sqrt(
            dx * dx +
            dy * dy
        );


    if (distance < 100) {
        return;
    }


    const opacity =
        Math.min(
            distance / 900,
            0.18
        );


    ctx.beginPath();

    ctx.moveTo(
        creature.mouthX,
        creature.mouthY
    );

    ctx.lineTo(
        flyX,
        flyY
    );


    ctx.setLineDash([
        3,
        9
    ]);


    ctx.strokeStyle =
        `rgba(
            255,
            30,
            30,
            ${opacity}
        )`;

    ctx.lineWidth = 0.7;

    ctx.stroke();

    ctx.setLineDash([]);
}


// ============================================================
// CAUGHT EFFECT
// ============================================================

function drawCaughtEffect() {

    if (!creature.caught) {
        return;
    }


    // Red circular pulse

    const pulse =
        8 +
        Math.sin(
            creature.eatingTime * 3
        ) * 4;


    ctx.beginPath();

    ctx.arc(
        creature.mouthX,
        creature.mouthY,
        pulse,
        0,
        Math.PI * 2
    );


    ctx.strokeStyle =
        "rgba(255,0,0,0.35)";

    ctx.lineWidth = 1;

    ctx.stroke();


    // Small particles

    for (
        let i = 0;
        i < 5;
        i++
    ) {

        const particleAngle =
            creature.eatingTime * 0.5 +
            i;


        const particleDistance =
            15 +
            Math.sin(
                creature.eatingTime * 2 +
                i
            ) * 5;


        const px =
            creature.mouthX +
            Math.cos(
                particleAngle
            ) *
            particleDistance;


        const py =
            creature.mouthY +
            Math.sin(
                particleAngle
            ) *
            particleDistance;


        ctx.beginPath();

        ctx.arc(
            px,
            py,
            1.2,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            "rgba(255,30,30,0.6)";

        ctx.fill();
    }
}


// ============================================================
// MAIN ANIMATION
// ============================================================

function animate(time) {

    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    // Update spider

    updateCreature(time);


    // Draw in layers

    drawTrail();

    drawBodyNetwork();

    drawLegs();

    drawBody();

    drawEyes();

    drawCursorConnection();

    drawCaughtEffect();


    requestAnimationFrame(
        animate
    );
}


// Start

requestAnimationFrame(
    animate
);


// ============================================================
// TRACKING TEXT
// ============================================================

function updateTracking() {

    const dx =
        flyX -
        creature.mouthX;


    const dy =
        flyY -
        creature.mouthY;


    const distance =
        Math.sqrt(
            dx * dx +
            dy * dy
        );


    let tracking =
        Math.max(
            0,
            Math.min(
                100,
                Math.round(
                    100 -
                    distance / 8
                )
            )
        );


    if (creature.caught) {
        tracking = 100;
    }


    const trackingElement =
        document.getElementById(
            "tracking"
        );


    if (trackingElement) {

        trackingElement.textContent =
            tracking + "%";
    }
}


setInterval(
    updateTracking,
    100
);


// ============================================================
// MOUSE ENTER / LEAVE
// ============================================================

document.addEventListener(
    "mouseleave",
    () => {

        spiderCursor.style.opacity = "0";
    }
);


document.addEventListener(
    "mouseenter",
    () => {

        spiderCursor.style.opacity = "1";
    }
);