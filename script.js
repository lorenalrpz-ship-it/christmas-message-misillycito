const typeSound = new Audio("assets/sounds/type.mp3");
const paperSound = new Audio("assets/sounds/paper.mp3");
const popSound = new Audio("assets/sounds/pop.mp3");

typeSound.volume = 0.20;
paperSound.volume = 0.20;
popSound.volume = 0.20;

const content = document.getElementById("content");
const hint = document.getElementById("hint");
const terminal = document.getElementById("terminal");

let inChoice = false;
let step = 0;
let typing = false;
let snowStarted = false;
let finalScene = false;


const scenes = [
`> booting christmas_protocol.exe
> checking distance...
> Ecuador → California ✔
> feelings detected: critical
> loading message...`,

"ENVELOPE",

"CHOICE", 
"CHOICE_RESULT",

// CARTA 1
`Hey, love,

I don't usually get this romantic,
but Christmas gives me courage.

And maybe it's the lights,
or the music,
or the way this year surprised me,
but I needed you to know...

Even with so much distance,
with different skies and time zones,
you've been the best thing
that's happened to me this year.`,

// CARTA 2
`You brighten my days,
my laughs are louder,
my jokes are sillier,
and my heart is so, so happy.

You're my favorite nerdcito,
my sillycito,
my safe haven,
my person.

I love you so much.
Like… un montón.`,

// CARTA 3
`Like that kind of love where I smile at my phone
every time I see your pictures
and I replay our conversations.

Thank you for being you,
for choosing me,
for staying,
even when things get weird
or calm
or complicated.

And yes, I would choose you again.
This Christmas,
next Christmas,
and every Christmas after that.

Con todo mi corazón 🤍`
];


function typeWriter(text, isLetter = false) {
    typing = true;
    content.innerHTML = "";

    let target = content;

    if (isLetter) {
        const letter = document.createElement("div");
        letter.className = "letter";
        content.appendChild(letter);
        target = letter;
        paperSound.play().catch(() => {});
    }

    // cursor
    const cursor = document.createElement("span");
    cursor.className = "cursor";
    cursor.textContent = "▮";
    target.appendChild(cursor);

    let i = 0;

    function typingEffect() {
        if (i < text.length) {

            const charNode = document.createTextNode(text.charAt(i));
            target.insertBefore(charNode, cursor);

            if (i % 2 === 0 && text.charAt(i) !== " ") {
                typeSound.currentTime = 0;
                typeSound.play().catch(() => {});
            }

            i++;
            setTimeout(typingEffect, 105);
        } else {
            typing = false;
            cursor.remove();
            typeSound.pause();
            typeSound.currentTime = 0;

        if (!finalScene) {
            hint.style.display = "block";
            hint.innerHTML = "click to continue...";
}

        }
    }

    typingEffect();
}

function showEnvelope() {
    content.innerHTML = "";

    const wrapper = document.createElement("div");
    wrapper.style.textAlign = "center";

    const envelope = document.createElement("div");
    envelope.className = "envelope";

    const instruction = document.createElement("div");
    instruction.textContent = "tap the letter to decrypt 💌";
    instruction.style.fontSize = "22px";
    instruction.style.marginTop = "20px";

    const progressContainer = document.createElement("div");
    progressContainer.className = "progress-container";

    const progressBar = document.createElement("div");
    progressBar.className = "progress-bar";

    progressContainer.appendChild(progressBar);

    const percentText = document.createElement("div");
    percentText.style.marginTop = "10px";
    percentText.style.fontSize = "20px";
    percentText.textContent = "0%";

    wrapper.appendChild(envelope);
    wrapper.appendChild(instruction);
    wrapper.appendChild(progressContainer);
    wrapper.appendChild(percentText);
    terminal.appendChild(wrapper);

    let taps = 0;
    const maxTaps = 5;

    envelope.addEventListener("click", (e) => {
        e.stopPropagation();
        taps++;

        const percent = Math.min((taps / maxTaps) * 100, 100);
        progressBar.style.width = percent + "%";
        percentText.textContent = Math.round(percent) + "%";

        popSound.play().catch(() => {});

        if (taps >= maxTaps) {
            instruction.textContent = "access granted";

            setTimeout(() => {
                envelope.classList.add("open");

                for (let i = 0; i < 3; i++) {
                    const heart = document.createElement("div");
                    heart.className = "heart";
                    heart.textContent = "❤️";
                    envelope.appendChild(heart);
                }

                setTimeout(() => {
                    wrapper.remove();
                    step++;
                    showScene();
                }, 1200);
            }, 600);
        }
    });
}

function showScene() {
    hint.style.display = "none";

    if (scenes[step] === "ENVELOPE") {
        showEnvelope();
        return;
    }

    if (scenes[step] === "CHOICE") {
        showChoice(); 
        return;
    }

    if (scenes[step] === "CHOICE_RESULT") {
        showChoiceResult();
        return;
    }

    const isLetter = step >= 3;
    typeWriter(scenes[step], isLetter);

    
}


document.body.addEventListener("click", () => {
    if (typing || inChoice) return;

    if (step < scenes.length - 1) {
        step++;
        showScene();
    } else {
    finalScene = true;         
    hint.style.display = "none";
    hint.innerHTML = "";

    typeWriter(
        `Status report:

        ✔ Message delivered
        ✔ Heart successfully stolen
        ✔ Christmas saved 🎄

        end of transmission`,
        false
    );

    startSnow();
}

});


// ❄️ SNOW
function startSnow() {
    if (snowStarted) return;
    snowStarted = true;

    const container = document.getElementById("snow-container");

    setInterval(() => {
        const snowflake = document.createElement("div");
        snowflake.className = "snowflake";
        snowflake.textContent = "❄";

        snowflake.style.left = Math.random() * 100 + "vw";
        snowflake.style.animationDuration = 5 + Math.random() * 5 + "s";
        snowflake.style.fontSize = 10 + Math.random() * 10 + "px";

        container.appendChild(snowflake);

        setTimeout(() => snowflake.remove(), 10000);
    }, 300);
}

showScene();

function showChoice() {
    inChoice = true;
    content.innerHTML = "";

    const box = document.createElement("div");
    box.className = "choice-box";

box.innerHTML = `
    <p class="choice-title">Incoming message detected.</p>
    <p class="choice-sub">Encryption level: high</p>
    <p class="choice-sub">Choose access method:</p>

    <div class="choice-options">
        <div class="choice-option" data-type="careful">
            <div class="choice-main">OPEN CAREFULLY</div>
            <span>✓ safe · ✓ logical · ✓ very you</span>
        </div>

        <div class="choice-option" data-type="chaos">
            <div class="choice-main">OPEN WITH CHAOS</div>
            <span>⚠ impulsive · ⚠ risky · ⚠ still you</span>
        </div>
    </div>
`;


    content.appendChild(box);
    hint.style.display = "none";

    

    box.querySelectorAll(".choice-option").forEach(option => {

        option.addEventListener("mouseenter", () => {
        popSound.volume = 0.1;
        popSound.currentTime = 0;
        popSound.play().catch(() => {});
    });
        option.addEventListener("click", (e) => {
            e.stopPropagation(); // 🔥 CLAVE
            popSound.play().catch(() => {});

            inChoice = false;
            content.innerHTML = "";

            typeWriter(
`Decision analysis complete:
✓ smart
✓ chaotic
✓ nerdcito

Conclusion:
perfect match 🤍`,
            false
            );

            setTimeout(() => {
                step = scenes.indexOf("CHOICE_RESULT");
                showScene();
            }, 2600);
        });
    });
}
function showChoiceResult() {
    content.innerHTML = "";

    typeWriter(
`Result:
Choice irrelevant.

You were going to read this anyway.
Because it’s for you 🤍`,
    false
    );

}
