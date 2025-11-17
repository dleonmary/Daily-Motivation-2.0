const moods = [
  { mood: "happy", emoji: "😊", text: "I'm Feeling Happy", color: "#FFC94A" },
  { mood: "sad", emoji: "😢", text: "I'm Feeling Sad", color: "#70A0AF" },
  { mood: "tired", emoji: "🥱", text: "I'm Feeling Tired", color: "#B7EFC5" },
  { mood: "stressed", emoji: "😰", text: "I'm Feeling Stressed", color: "#F7A072" },
  { mood: "angry", emoji: "😡", text: "I'm Feeling Angry", color: "#F76E6C" }
];

const moodQuotes = {
  happy: [
    "Your glow is contagious—spread those good vibes everywhere you go.",
    "Celebrate your wins, even the tiny ones. They all matter.",
    "Your happiness is a flex. Don’t be afraid to show it.",
    "Keep riding that high—your energy lifts the whole room.",
    "Let gratitude be your playlist today."
  ],
  sad: [
    "It’s okay to feel down—give yourself permission to pause.",
    "You’re not 'too much' or 'too little.' You’re enough, right now.",
    "Remember: even the longest nights end with sunrise.",
    "Don’t rush your healing. Your heart works on its own timeline.",
    "Asking for help is brave. You’re stronger than you think."
  ],
  tired: [
    "Rest isn’t quitting—it’s charging up for your next big thing.",
    "You’ve survived 100% of your hardest days. Take it easy today.",
    "It’s okay to log off and reboot. Your dreams can wait for you.",
    "Self-care isn’t selfish. Put yourself first for a change.",
    "You’re allowed to be tired. Don’t let hustle culture guilt you."
  ],
  stressed: [
    "Breathe. You’re not falling behind; you’re just human.",
    "Progress > perfection. Small steps still move you forward.",
    "You can handle this—remember how much you’ve already overcome.",
    "Take breaks, not breakdowns. You deserve kindness.",
    "Being overwhelmed doesn't mean you're weak. It means you care."
  ],
  angry: [
    "Channel that fire—let it fuel your growth, not burn you out.",
    "It’s okay to be mad, but don’t let it steal your peace.",
    "Speak your truth, but don’t let anger write your story.",
    "Let it out, then let it go. You’re bigger than your rage.",
    "You control your vibe. Choose calm when you can."
  ]
};

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.textContent.trim().toLowerCase() === id);
  });
}

function exitApp() {
  window.location.href = "https://www.google.com";
}

function selectMood(idx) {
  document.querySelectorAll('.mood-emoji').forEach(e=>e.classList.remove('selected'));
  document.querySelectorAll('.mood-emoji')[idx].classList.add('selected');
  const moodObj = moods[idx];
  document.getElementById('mainEmoji').textContent = moodObj.emoji;
  document.getElementById('mainLabel').textContent = moodObj.text;
  document.querySelector('.mood-card-alt').style.background = moodObj.color;
  document.querySelector('.mood-card-alt').dataset.mood = moodObj.mood;
}

function confirmMood() {
  const moodKey = document.querySelector('.mood-card-alt').dataset.mood || "happy";
  const quotes = moodQuotes[moodKey];
  const quote = quotes[Math.floor(Math.random()*quotes.length)];
  document.getElementById('quoteText').textContent = quote;
  showScreen('quote');
}

document.addEventListener('DOMContentLoaded', function() {
  selectMood(0); // Happy
});