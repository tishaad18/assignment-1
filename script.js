/* ==================================================
   INTERNET SLOT MACHINE
================================================== */

const internetOutcomes = [

  {
    icon: "💬",
    title: "TEXT",
    detail: "someone wants you"
  },

  {
    icon: "🛍️",
    title: "TARGETED AD",
    detail: "you looked once"
  },

  {
    icon: "🚨",
    title: "BAD NEWS",
    detail: "breaking right now"
  },

  {
    icon: "😭",
    title: "MEME",
    detail: "sent by four people"
  },

  {
    icon: "👀",
    title: "PROFILE",
    detail: "someone attractive"
  },

  {
    icon: "🛒",
    title: "SHOPPING",
    detail: "only two left"
  },

  {
    icon: "🕳️",
    title: "NOTHING",
    detail: "pull again"
  },

  {
    icon: "🌀",
    title: "RABBIT HOLE",
    detail: "47 minutes later"
  },

  {
    icon: "❤️",
    title: "LIKE",
    detail: "tiny hit of approval"
  },

  {
    icon: "📦",
    title: "DELIVERY",
    detail: "out for delivery"
  },

  {
    icon: "📚",
    title: "DEADLINE",
    detail: "due at 11:59"
  },

  {
    icon: "🎧",
    title: "SONG",
    detail: "new obsession"
  },

  {
    icon: "📸",
    title: "STORY",
    detail: "posted 3 minutes ago"
  },

  {
    icon: "🔥",
    title: "DRAMA",
    detail: "you need context"
  },

  {
    icon: "🧠",
    title: "RANDOM FACT",
    detail: "now permanently stored"
  },

  {
    icon: "🔍",
    title: "SEARCH",
    detail: "how did you get here?"
  },

  {
    icon: "✨",
    title: "INSPO",
    detail: "save for later"
  },

  {
    icon: "📨",
    title: "EMAIL",
    detail: "marked unread"
  },

  {
    icon: "💸",
    title: "SALE",
    detail: "ending in 04:59"
  },

  {
    icon: "🙃",
    title: "OVERSHARING",
    detail: "close friends only"
  },

  {
    icon: "📱",
    title: "NOTIFICATION",
    detail: "not actually important"
  },

  {
    icon: "💀",
    title: "OLD POST",
    detail: "from 2017"
  },

  {
    icon: "🧾",
    title: "RECEIPT",
    detail: "you spent how much?"
  },

  {
    icon: "🌐",
    title: "NEW TAB",
    detail: "you forgot why"
  }

];


/* ==================================================
   ELEMENTS
================================================== */

const lever =
  document.querySelector("#lever");

const leverImage =
  document.querySelector("#lever-image");

const reels =
  document.querySelectorAll(".reel");

const machine =
  document.querySelector(".machine");

const status =
  document.querySelector("#machine-status");


/* ==================================================
   LEVER IMAGES
================================================== */

const leverUpImage =
  "lever-up.webp";

const leverDownImage =
  "lever-down.webp";


/* ==================================================
   PRELOAD DOWN IMAGE
================================================== */

const preloadLever =
  new Image();

preloadLever.src =
  leverDownImage;


/* ==================================================
   STATE
================================================== */

let spinning =
  false;


/* ==================================================
   RANDOM OUTCOME
================================================== */

function randomOutcome() {

  const randomIndex =
    Math.floor(
      Math.random()
      *
      internetOutcomes.length
    );


  return internetOutcomes[
    randomIndex
  ];

}


/* ==================================================
   SHOW OUTCOME
================================================== */

function showOutcome(
  reel,
  outcome
) {

  const icon =
    reel.querySelector(
      ".reel-icon"
    );

  const title =
    reel.querySelector(
      "strong"
    );

  const detail =
    reel.querySelector(
      "small"
    );


  icon.textContent =
    outcome.icon;

  title.textContent =
    outcome.title;

  detail.textContent =
    outcome.detail;

}


/* ==================================================
   SCRAMBLE
================================================== */

function scrambleReels() {

  reels.forEach(
    reel => {

      showOutcome(
        reel,
        randomOutcome()
      );

    }
  );

}


/* ==================================================
   DING SOUND
================================================== */

function playDing() {

  const AudioContext =
    window.AudioContext
    ||
    window.webkitAudioContext;


  if (!AudioContext) {
    return;
  }


  const audio =
    new AudioContext();


  const oscillator =
    audio.createOscillator();


  const gain =
    audio.createGain();


  oscillator.type =
    "sine";


  oscillator.frequency.setValueAtTime(
    650,
    audio.currentTime
  );


  oscillator.frequency.exponentialRampToValueAtTime(
    1200,
    audio.currentTime + 0.16
  );


  gain.gain.setValueAtTime(
    0.12,
    audio.currentTime
  );


  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audio.currentTime + 0.35
  );


  oscillator.connect(
    gain
  );


  gain.connect(
    audio.destination
  );


  oscillator.start();


  oscillator.stop(
    audio.currentTime + 0.35
  );

}


/* ==================================================
   PULL LEVER
================================================== */

function pullLever() {

  if (spinning) {
    return;
  }


  spinning =
    true;


  /* SWITCH TO DOWN LEVER */

  leverImage.src =
    leverDownImage;


  lever.classList.add(
    "pulling"
  );


  status.textContent =
    "REFRESHING...";


  /* START ALL REELS */

  reels.forEach(
    reel => {

      reel.classList.add(
        "spinning"
      );

    }
  );


  /* RANDOM CONTENT WHILE SPINNING */

  const scramble =
    setInterval(
      scrambleReels,
      85
    );


  /* ==========================================
     LEVER RETURNS UP
  =========================================== */

  setTimeout(
    () => {

      leverImage.src =
        leverUpImage;


      lever.classList.remove(
        "pulling"
      );

    },
    520
  );


  /* ==========================================
     STOP REEL 1
  =========================================== */

  setTimeout(
    () => {

      reels[0].classList.remove(
        "spinning"
      );


      showOutcome(
        reels[0],
        randomOutcome()
      );

    },
    900
  );


  /* ==========================================
     STOP REEL 2
  =========================================== */

  setTimeout(
    () => {

      reels[1].classList.remove(
        "spinning"
      );


      showOutcome(
        reels[1],
        randomOutcome()
      );

    },
    1200
  );


  /* ==========================================
     STOP REEL 3
  =========================================== */

  setTimeout(
    () => {

      clearInterval(
        scramble
      );


      reels[2].classList.remove(
        "spinning"
      );


      showOutcome(
        reels[2],
        randomOutcome()
      );


      status.textContent =
        "PULL AGAIN";


      machine.classList.add(
        "win-flash"
      );


      playDing();


      setTimeout(
        () => {

          machine.classList.remove(
            "win-flash"
          );

        },
        450
      );


      spinning =
        false;

    },
    1500
  );

}


/* ==================================================
   CLICK EVENT
================================================== */

lever.addEventListener(
  "click",
  pullLever
);