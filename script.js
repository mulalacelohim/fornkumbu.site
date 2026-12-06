const poems = [
  {
    "title": "The Gift of You",
    "theme": "Appreciation",
    "lines": "Some gifts arrive without a ribbon,\nWithout a sound, without a sign.\nYou came as softly as the morning,\nAnd made its ordinary light shine.\nI thank God for your gentle presence,\nFor all the kindness that you do;\nOf all the prayers I never whispered,\nOne beautiful answer has been you.",
    "verse": "“Every good gift and every perfect gift is from above.”",
    "reference": "James 1:17 · KJV",
    "meaning": "I receive your presence with gratitude, remembering that love is a gift to cherish, never something to take for granted."
  },
  {
    "title": "A Love That Stays",
    "theme": "Commitment",
    "lines": "I cannot promise cloudless weather,\nOr days untouched by doubt or rain.\nBut I can choose to walk beside you,\nAnd choose that road with you again.\nNot only when your laughter finds me,\nNot only when the sky is blue;\nIn quiet work and honest kindness,\nI want my love to stay with you.",
    "verse": "“Charity never faileth.”",
    "reference": "1 Corinthians 13:8 · KJV",
    "meaning": "Lasting love is more than a feeling. It is the daily decision to be kind, faithful, and present."
  },
  {
    "title": "In Your Own Time",
    "theme": "Patience",
    "lines": "You need not bloom to fit my season,\nOr hurry what your heart must learn.\nI will not measure you in milestones,\nOr ask for love you have to earn.\nLet us be gentle with each other,\nLeave room for all we cannot see;\nA patient love can hold the silence,\nAnd let us both grow honestly.",
    "verse": "“Charity suffereth long, and is kind.”",
    "reference": "1 Corinthians 13:4 · KJV",
    "meaning": "I want to give you patience, not pressure, and make room for both of us to grow at a healthy pace."
  },
  {
    "title": "When We Pray",
    "theme": "Faith",
    "lines": "When words are few and worries gather,\nWhen plans are far beyond our sight,\nMay we turn first toward our Father,\nAnd place our questions in His light.\nI do not know each road before us,\nBut this is what I hope to do:\nWalk humbly, listen, pray beside you,\nAnd trust His love to guide us through.",
    "verse": "“Trust in the LORD with all thine heart.”",
    "reference": "Proverbs 3:5 · KJV",
    "meaning": "Our future does not need every answer today. We can seek God together while making thoughtful, loving choices."
  },
  {
    "title": "An Honest Heart",
    "theme": "Loyalty",
    "lines": "Let mine be love that needs no hiding,\nNo second story, no disguise.\nLet truth be something you can lean on,\nA steady light within my eyes.\nIn little choices, unseen moments,\nMay what I say be what I do;\nI want to build a place of safety,\nWith an honest heart for you.",
    "verse": "“Let not mercy and truth forsake thee.”",
    "reference": "Proverbs 3:3 · KJV",
    "meaning": "Loyalty grows through honesty and consistent actions. I want my words and choices to help you feel safe."
  },
  {
    "title": "My Favourite Friend",
    "theme": "Friendship",
    "lines": "Before the grand and lovely gestures,\nBefore the words I long to send,\nI treasure all our little moments,\nThe simple joy of being friends.\nYour stories matter, so does laughter,\nThe quiet things we wander through;\nLove feels like somewhere I belong to,\nWhen I can be myself with you.",
    "verse": "“A friend loveth at all times.”",
    "reference": "Proverbs 17:17 · KJV",
    "meaning": "I cherish friendship at the heart of our relationship: listening, laughing, and showing up for each other."
  },
  {
    "title": "Room to Become",
    "theme": "Growth",
    "lines": "We are not finished works of wonder,\nWe carry things we need to mend.\nMay love be brave enough to listen,\nAnd humble when we must begin again.\nNot making either heart feel smaller,\nNot keeping score of what we knew;\nBut helping every good thing flourish,\nAs I grow alongside of you.",
    "verse": "“Iron sharpeneth iron; so a man sharpeneth the countenance of his friend.”",
    "reference": "Proverbs 27:17 · KJV",
    "meaning": "Growing together means encouraging each other and welcoming honest conversations with kindness."
  },
  {
    "title": "The Quiet Kind",
    "theme": "Tenderness",
    "lines": "Some love is loud enough for crowds,\nBut mine would meet you at the door,\nRemember how you take your tea,\nAnd ask about your day once more.\nIn patient hands and gentle answers,\nIn little things I want to do,\nMay you discover, without asking,\nHow deeply I take care of you.",
    "verse": "“Let all your things be done with charity.”",
    "reference": "1 Corinthians 16:14 · KJV",
    "meaning": "Love belongs in ordinary moments as much as special ones. Small acts of care are worth doing well."
  },
  {
    "title": "Through Every Season",
    "theme": "Hope",
    "lines": "If winter settles on our window,\nAnd everything seems slow to start,\nMay hope still find a little shelter,\nWithin the rooms of either heart.\nWe need not turn away from sorrow,\nOr force a smile to make it through;\nWe can be gentle with tomorrow,\nAnd greet its light together, too.",
    "verse": "“Rejoicing in hope; patient in tribulation; continuing instant in prayer.”",
    "reference": "Romans 12:12 · KJV",
    "meaning": "Hope does not ignore hard days. We can face them with patience, prayer, and support for one another."
  },
  {
    "title": "With God at the Centre",
    "theme": "Our future",
    "lines": "If we should build a life together,\nLet kindness be its open door.\nLet faith be more than words we speak of,\nAnd grace be what we practise more.\nNot perfect hearts, but willing spirits,\nNot flawless days, but love made true;\nWhatever God may place before us,\nI hope to grow in love with you.",
    "verse": "“And above all these things put on charity, which is the bond of perfectness.”",
    "reference": "Colossians 3:14 · KJV",
    "meaning": "My hope is a relationship rooted in God’s love, where kindness and grace shape the future we build."
  }
];

const reasons = [
  [
    "Your beautiful heart",
    "The way you care, even in the smallest moments, makes the world feel a little softer."
  ],
  [
    "The joy you bring",
    "Your laughter turns an ordinary day into a memory I want to keep."
  ],
  [
    "Your quiet strength",
    "I admire the courage it takes to keep growing, hoping, and being yourself."
  ],
  [
    "The friend you are",
    "I love that we can talk, laugh, and simply be. Your company means so much to me."
  ],
  [
    "The faith we share",
    "Growing closer to God alongside you is something I deeply treasure."
  ],
  [
    "Simply because you’re you",
    "Not because you have to be perfect. Not because you have to earn it. Just you."
  ]
];

// With All My Heart — plain JavaScript (no React or other framework).

const opening = document.getElementById("opening");
const openingFooter = document.getElementById("opening-footer");
const loveContent = document.getElementById("love-content");
const headerNote = document.getElementById("header-note");
const siteNav = document.getElementById("site-nav");

const poemGrid = document.getElementById("poem-grid");
const reasonsGrid = document.getElementById("reasons-grid");

const poemDialog = document.getElementById("poem-dialog");
const letterDialog = document.getElementById("letter-dialog");
const dialogOverlay = document.getElementById("dialog-overlay");

let currentPoemIndex = 0;
let activeDialog = null;

// Small icon used in the reasons section.
function heartIcon() {
  return `
    <svg class="reason-icon" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="1.2" aria-hidden="true">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>
    </svg>`;
}

// Build the ten poem cards from the original poem information.
function showPoemCards() {
  poemGrid.innerHTML = poems.map((poem, index) => `
    <button class="poem-card" type="button" data-poem-index="${index}"
            aria-label="Read ${escapeHTML(poem.title)}">
      <span class="number">${String(index + 1).padStart(2, "0")}</span>
      <span>
        <h3>${escapeHTML(poem.title)}</h3>
        <p>${escapeHTML(poem.theme)} · ${escapeHTML(poem.reference.replace(" · KJV", ""))}</p>
      </span>
      <span class="card-arrow" aria-hidden="true">→</span>
    </button>
  `).join("");
}

// Build the six reasons from the original website.
function showReasons() {
  reasonsGrid.innerHTML = reasons.map(([title, description]) => `
    <article class="reason">
      ${heartIcon()}
      <h3>${escapeHTML(title)}</h3>
      <p>${escapeHTML(description)}</p>
    </article>
  `).join("");
}

// Protect text from being interpreted as HTML.
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

// Move from the opening screen into the full love story.
function openHeart() {
  opening.hidden = true;
  openingFooter.hidden = true;
  loveContent.hidden = false;
  headerNote.hidden = true;
  siteNav.hidden = false;
  window.scrollTo({ top: 0, behavior: "instant" });
}

// Return to the opening screen.
function returnToOpening(event) {
  event.preventDefault();
  loveContent.hidden = true;
  opening.hidden = false;
  openingFooter.hidden = false;
  siteNav.hidden = true;
  headerNote.hidden = false;
  closeDialog();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Open a poem and fill the reading window with its original text and scripture.
function openPoem(index) {
  currentPoemIndex = index;
  const poem = poems[currentPoemIndex];

  document.getElementById("poem-theme").textContent = poem.theme;
  document.getElementById("poem-title").textContent = poem.title;
  document.getElementById("poem-lines").textContent = poem.lines;
  document.getElementById("poem-verse").textContent = poem.verse;
  document.getElementById("poem-reference").textContent = poem.reference;
  document.getElementById("poem-meaning").textContent = poem.meaning;
  document.getElementById("poem-count").textContent = `${index + 1} of ${poems.length}`;

  document.getElementById("previous-poem").disabled = index === 0;
  document.getElementById("next-poem").disabled = index === poems.length - 1;

  showDialog(poemDialog);
}

function showDialog(dialog) {
  activeDialog = dialog;
  dialogOverlay.hidden = false;
  dialog.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDialog() {
  poemDialog.hidden = true;
  letterDialog.hidden = true;
  dialogOverlay.hidden = true;
  document.body.style.overflow = "";
  activeDialog = null;
}

function showPreviousPoem() {
  if (currentPoemIndex > 0) openPoem(currentPoemIndex - 1);
}

function showNextPoem() {
  if (currentPoemIndex < poems.length - 1) openPoem(currentPoemIndex + 1);
}

// Opening and closing the letter.
function openLetter() {
  showDialog(letterDialog);
}

// Music is started only after the visitor presses the music button.
const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");
const musicBars = document.getElementById("music-bars");
let musicIsPlaying = false;

async function toggleMusic() {
  if (musicIsPlaying) {
    music.pause();
    return;
  }

  try {
    music.volume = 0.4;
    await music.play();
    musicIsPlaying = true;
    musicButton.textContent = "Ⅱ";
    musicButton.setAttribute("aria-label", "Pause background music");
    musicButton.title = "Pause music";
    musicLabel.textContent = "A little music for us";
    musicBars.classList.add("playing");
  } catch (error) {
    musicLabel.textContent = "Music unavailable — try again";
  }
}

music.addEventListener("pause", () => {
  musicIsPlaying = false;
  musicButton.textContent = "▶";
  musicButton.setAttribute("aria-label", "Play background music");
  musicButton.title = "Play music";
  musicBars.classList.remove("playing");
});

music.addEventListener("error", () => {
  musicLabel.textContent = "Music unavailable — try again";
  musicIsPlaying = false;
  musicBars.classList.remove("playing");
});

// The surprise message can be opened and hidden again.
const surpriseButton = document.getElementById("surprise-toggle");
const surpriseMessage = document.getElementById("surprise-message");

function toggleSurprise() {
  const isOpening = surpriseMessage.hidden;
  surpriseMessage.hidden = !isOpening;
  surpriseButton.innerHTML = isOpening
    ? "<span>♡</span> Keep it close"
    : "<span>♡</span> Your Little Surprise";
  surpriseButton.setAttribute("aria-expanded", String(isOpening));
}

// Connect all buttons and links to their actions.
document.getElementById("open-heart").addEventListener("click", openHeart);
document.getElementById("home-link").addEventListener("click", returnToOpening);
document.getElementById("read-letter").addEventListener("click", openLetter);
document.getElementById("close-poem").addEventListener("click", closeDialog);
document.getElementById("close-letter").addEventListener("click", closeDialog);
document.getElementById("previous-poem").addEventListener("click", showPreviousPoem);
document.getElementById("next-poem").addEventListener("click", showNextPoem);
document.getElementById("music-toggle").addEventListener("click", toggleMusic);
document.getElementById("surprise-toggle").addEventListener("click", toggleSurprise);
dialogOverlay.addEventListener("click", closeDialog);

poemGrid.addEventListener("click", event => {
  const card = event.target.closest("[data-poem-index]");
  if (card) openPoem(Number(card.dataset.poemIndex));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && activeDialog) closeDialog();
  if (activeDialog === poemDialog && event.key === "ArrowLeft") showPreviousPoem();
  if (activeDialog === poemDialog && event.key === "ArrowRight") showNextPoem();
});

// Start by displaying the original poem cards and reasons.
showPoemCards();
showReasons();
