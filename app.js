const PROFILES = [
  {
    id: 1,
    name: "Madison, 24",
    gender: "women",
    city: "Los Angeles, CA",
    role: "Nursing & Fitness",
    online: "Online • 1.8 mi",
    fomo: "👀 4 viewing now • 3 sparked in 5m",
    match: "98% Match",
    scores: { music: 98, night: 95, spont: 99 },
    poll: { q: "Tonight's vibe?", a: "🚗 PCH Drive", b: "🌮 Street Tacos", pctA: 64 },
    bio: '"Iced vanilla latte addict ☕ Looking for someone spontaneous for street tacos or a late-night PCH drive tonight ✨"',
    tags: ["🌮 Street Tacos", "🚗 Night Drives", "🧘 Pilates", "🌊 Malibu"],
    icebreakers: ["Street tacos at midnight? 🌮", "What's on your PCH playlist? 🚗", "Iced latte spot rec? ☕"],
    voiceQuote: '"Hey cutie, tap play to hear my vibe tonight..."',
    voiceDuration: 14,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
    initial: "M"
  },
  {
    id: 2,
    name: "Chloe, 23",
    gender: "women",
    city: "Miami, FL",
    role: "Creative Director",
    online: "Online • 2.4 mi",
    fomo: "👀 7 viewing now • 5 sparked in 5m",
    match: "96% Match",
    scores: { music: 99, night: 94, spont: 96 },
    poll: { q: "Miami night pick?", a: "🍸 Rooftop", b: "🎧 Vinyl Lounge", pctA: 58 },
    bio: '"Sunset rooftop drinks, vinyl records, and spontaneous weekend flights. Show me your best playlist 🎧🌴"',
    tags: ["🌴 South Beach", "🎧 Vinyl", "🍸 Rooftops", "✈️ Travel"],
    icebreakers: ["Favorite vinyl right now? 🎧", "Best rooftop in Miami? 🍸", "Next weekend flight where? ✈️"],
    voiceQuote: '"Just got off set in Wynwood, who is up for drinks?"',
    voiceDuration: 12,
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    initial: "C"
  },
  {
    id: 3,
    name: "Elena, 26",
    gender: "women",
    city: "New York, NY",
    role: "Fashion & Photography",
    online: "Online • 1.1 mi",
    fomo: "👀 5 viewing now • 2 sparked in 5m",
    match: "95% Match",
    scores: { music: 94, night: 98, spont: 93 },
    poll: { q: "West Village plan?", a: "🎷 Jazz Bar", b: "📸 Night Walk", pctA: 71 },
    bio: '"SoHo gallery walks by day, hidden jazz bars in the West Village by night. Let’s skip the small talk 🎷"',
    tags: ["📸 Film Cam", "🎷 Jazz Bars", "☕ Espresso", "🗽 SoHo"],
    icebreakers: ["35mm or medium format? 📸", "Favorite West Village jazz spot? 🎷", "Espresso martini tonight? 🍸"],
    voiceQuote: '"Walking through West Village right now, say hi!"',
    voiceDuration: 16,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
    initial: "E"
  },
  {
    id: 6,
    name: "Sophia, 22",
    gender: "women",
    city: "Miami, FL",
    role: "Pilates & Swimwear",
    online: "Online • 1.4 mi",
    fomo: "👀 9 viewing now • 6 sparked in 5m",
    match: "97% Match",
    scores: { music: 96, night: 95, spont: 99 },
    poll: { q: "Miami weekend?", a: "🛥️ Yacht Day", b: "🍸 Brickell Drinks", pctA: 68 },
    bio: '"Morning ocean swims, iced matcha, and salsa dancing in Little Havana. Bring good vibes only 🌴✨"',
    tags: ["🛥️ Ocean", "💃 Salsa", "🍵 Matcha", "☀️ Brickell"],
    icebreakers: ["Best salsa spot in Miami? 💃", "Iced matcha or espresso? 🍵", "Brickell rooftop tonight? 🍸"],
    voiceQuote: '"Just finished Pilates by the bay, who is around?"',
    voiceDuration: 13,
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=80",
    initial: "S"
  },
  {
    id: 7,
    name: "Aria, 25",
    gender: "women",
    city: "Los Angeles, CA",
    role: "Music & DJ",
    online: "Online • 2.1 mi",
    fomo: "👀 8 viewing now • 5 sparked in 5m",
    match: "99% Match",
    scores: { music: 100, night: 98, spont: 97 },
    poll: { q: "After-hours vibe?", a: "🎧 House Set", b: "🌃 Sunset Strip", pctA: 72 },
    bio: '"Spinning melodic house in Silver Lake. Always down for late-night ramen and rooftop views 🎧🌙"',
    tags: ["🎧 House Music", "🍜 Late Ramen", "🌃 Silver Lake", "✨ Vinyl"],
    icebreakers: ["What's your go-to house track? 🎧", "Best ramen spot in LA? 🍜", "Spinning anywhere this weekend? 🌃"],
    voiceQuote: '"Testing a new set right now, tap in if you love house!"',
    voiceDuration: 15,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    initial: "A"
  },
  {
    id: 8,
    name: "Hailey, 24",
    gender: "women",
    city: "Austin, TX",
    role: "UX Designer",
    online: "Online • 1.9 mi",
    fomo: "👀 5 viewing now • 3 sparked in 5m",
    match: "95% Match",
    scores: { music: 93, night: 94, spont: 97 },
    poll: { q: "Austin tonight?", a: "🍹 Rainey St", b: "🎸 South Congress", pctA: 61 },
    bio: '"Paddleboarding at sunrise, patio margaritas at sunset. Looking for someone funny and spontaneous 🌵🍸"',
    tags: ["🌵 Austin", "🍹 Margaritas", "🎨 Design", "🐶 Dog Mom"],
    icebreakers: ["Best patio on Rainey St? 🍹", "Sunrise paddleboard fan? 🌊", "Favorite taco truck in Austin? 🌮"],
    voiceQuote: '"On South Congress grabbing coffee, say hey!"',
    voiceDuration: 12,
    image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=80",
    initial: "H"
  },
  {
    id: 9,
    name: "Nadia, 27",
    gender: "women",
    city: "New York, NY",
    role: "Art Curator",
    online: "Online • 0.9 mi",
    fomo: "👀 6 viewing now • 4 sparked in 5m",
    match: "96% Match",
    scores: { music: 95, night: 97, spont: 94 },
    poll: { q: "NYC date pick?", a: "🍷 Wine Bar", b: "🎭 Comedy Cellar", pctA: 55 },
    bio: '"Chelsea art openings, speakeasy cocktails, and midnight pizza slices in Tribeca 🍕🍷"',
    tags: ["🖼️ Art", "🍷 Speakeasy", "🍕 Tribeca", "🎭 Comedy"],
    icebreakers: ["Best speakeasy in Manhattan? 🍷", "Favorite NYC pizza slice? 🍕", "Comedy Cellar tonight? 🎭"],
    voiceQuote: '"Just stepped out of a gallery in Chelsea, let’s chat!"',
    voiceDuration: 14,
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&q=80",
    initial: "N"
  },
  {
    id: 10,
    name: "Sienna, 23",
    gender: "women",
    city: "Austin, TX",
    role: "Event Producer",
    online: "Online • 2.7 mi",
    fomo: "👀 4 viewing now • 3 sparked in 5m",
    match: "94% Match",
    scores: { music: 96, night: 93, spont: 95 },
    poll: { q: "Weekend energy?", a: "🎶 Live Festival", b: "🔥 Backyard Bonfire", pctA: 65 },
    bio: '"Always planning the next rooftop party or road trip. Bonus points if you can hold a conversation over tacos 🌮✨"',
    tags: ["🎶 Festivals", "🔥 Bonfires", "✈️ Road Trips", "📸 Polaroid"],
    icebreakers: ["Best concert you went to this year? 🎶", "Next road trip destination? ✈️", "Tacos or BBQ first? 🌮"],
    voiceQuote: '"Hey! Taking a break from event prep—entertain me 😊"',
    voiceDuration: 11,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80",
    initial: "S"
  },
  {
    id: 4,
    name: "Liam, 27",
    gender: "men",
    city: "Austin, TX",
    role: "Music Producer",
    online: "Online • 3.2 mi",
    fomo: "👀 3 viewing now • 4 sparked in 5m",
    match: "94% Match",
    scores: { music: 100, night: 92, spont: 91 },
    poll: { q: "Austin hangout?", a: "🎸 Live Music", b: "🔥 Late BBQ", pctA: 62 },
    bio: '"Late-night studio sessions, Austin BBQ, and kayaking on Lady Bird Lake. Always down for live music 🎸"',
    tags: ["🎸 Live Music", "🔥 BBQ", "🛶 Kayaking", "🌙 Night Owl"],
    icebreakers: ["What are you producing lately? 🎧", "Best BBQ in Austin? 🔥", "Live show tonight? 🎸"],
    voiceQuote: '"Just wrapped a track in East Austin, let’s chat!"',
    voiceDuration: 15,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
    initial: "L"
  },
  {
    id: 5,
    name: "Marcus, 25",
    gender: "men",
    city: "Los Angeles, CA",
    role: "Architect & Surfer",
    online: "Online • 2.0 mi",
    fomo: "👀 6 viewing now • 4 sparked in 5m",
    match: "97% Match",
    scores: { music: 95, night: 96, spont: 98 },
    poll: { q: "Sunset move?", a: "🏄 Venice Pier", b: "🎬 Rooftop Film", pctA: 53 },
    bio: '"Dawn patrol at Venice Beach, matcha runs, and rooftop cinema. Looking for someone with great energy 🌊"',
    tags: ["🏄 Surfing", "🍵 Matcha", "🎬 Cinema", "🏛️ Design"],
    icebreakers: ["How were the waves today? 🌊", "Best matcha in Venice? 🍵", "Rooftop movie pick? 🎬"],
    voiceQuote: '"Heading down to Venice Pier at sunset, join me?"',
    voiceDuration: 11,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
    initial: "M"
  }
];

// Generate 100+ additional unique female profiles
(function populateFemaleProfiles() {
  const firstNames = [
    "Ava", "Mia", "Luna", "Zoe", "Camila", "Layla", "Riley", "Zoey", "Nora", "Lily",
    "Eleanor", "Hannah", "Lillian", "Addison", "Aubrey", "Ellie", "Stella", "Natalie",
    "Leah", "Hazel", "Violet", "Aurora", "Savannah", "Audrey", "Brooklyn", "Bella",
    "Claire", "Skylar", "Lucy", "Paisley", "Everly", "Anna", "Caroline", "Nova",
    "Genesis", "Emilia", "Kennedy", "Samantha", "Maya", "Willow", "Kinsley", "Naomi",
    "Aaliyah", "Sarah", "Ariana", "Allison", "Gabriella", "Alice", "Madelyn", "Cora",
    "Ruby", "Eva", "Serenity", "Autumn", "Adeline", "Gianna", "Valentina", "Isla",
    "Eliana", "Quinn", "Nevaeh", "Ivy", "Sadie", "Piper", "Lydia", "Alexa",
    "Josephine", "Emery", "Julia", "Delilah", "Arianna", "Vivian", "Kaylee", "Sophie",
    "Brielle", "Madeline", "Peyton", "Rylee", "Clara", "Hadley", "Melanie", "Mackenzie",
    "Reagan", "Adalynn", "Liliana", "Jade", "Katherine", "Isabelle", "Faith", "Athena",
    "Brianna", "Kylie", "Lyla", "Jasmine", "Tessa", "Sydney", "Summer", "Dakota",
    "Kendall", "Brooke"
  ];
  const cities = ["Los Angeles, CA", "New York, NY", "Miami, FL", "Austin, TX"];
  const roles = [
    "Model & Content Creator", "Interior Designer", "Yoga Instructor", "Marketing Lead",
    "Nurse Practitioner", "Fashion Stylist", "Software Engineer", "Event Host",
    "Photographer", "Culinary Chef", "DJ & Producer", "Fitness Coach"
  ];
  const bios = [
    '"Golden hour chases, iced matcha, and spontaneous late-night drives ✨"',
    '"Looking for someone who can keep up with rooftop drinks and weekend getaways 🍸✈️"',
    '"Good music, great tacos, and even better energy. Tap match if you’re spontaneous 🌮🎧"',
    '"City lights, vinyl records, and midnight coffee runs. Let’s skip the boring small talk ☕🌙"',
    '"Always down for live music, beach sunsets, or trying a hidden speakeasy tonight 🌴🔥"'
  ];
  const tagSets = [
    ["🍸 Rooftops", "🎧 Vinyl", "✨ Night Owl", "🚗 Drives"],
    ["🌮 Tacos", "☕ Iced Latte", "🌊 Beach", "📸 Film"],
    ["🧘 Pilates", "✈️ Travel", "🎶 Live Music", "🌙 Late Night"],
    ["🍷 Wine Bar", "🎨 Art", "🔥 Spontaneous", "💃 Dancing"]
  ];
  const polls = [
    { q: "Tonight's move?", a: "🍸 Rooftop Drinks", b: "🚗 Late Drive" },
    { q: "First date vibe?", a: "🌮 Street Tacos", b: "☕ Coffee & Walk" },
    { q: "Weekend plan?", a: "🌊 Beach Sunset", b: "🎶 Live Music" }
  ];
  const portraits = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80"
  ];

  firstNames.forEach((fname, idx) => {
    const id = 11 + idx;
    const age = 21 + (idx % 9);
    const city = cities[idx % cities.length];
    const role = roles[idx % roles.length];
    const dist = (0.7 + ((idx * 7) % 45) / 10).toFixed(1);
    const matchPct = 91 + (idx % 9);
    const poll = polls[idx % polls.length];

    PROFILES.push({
      id,
      name: `${fname}, ${age}`,
      gender: "women",
      city,
      role,
      online: `Online • ${dist} mi`,
      fomo: `👀 ${3 + (idx % 8)} viewing now • ${2 + (idx % 6)} sparked in 5m`,
      match: `${matchPct}% Match`,
      scores: {
        music: 90 + (idx % 10),
        night: 91 + ((idx + 3) % 9),
        spont: 92 + ((idx + 5) % 8)
      },
      poll: { q: poll.q, a: poll.a, b: poll.b, pctA: 52 + (idx % 24) },
      bio: bios[idx % bios.length],
      tags: tagSets[idx % tagSets.length],
      icebreakers: [
        `Hey ${fname}! Up for ${poll.a.split(" ").slice(1).join(" ")}?`,
        `Best spot in ${city.split(",")[0]} right now? ✨`,
        `Love your vibe! What are you up to tonight?`
      ],
      voiceQuote: `"Hey! ${fname} here in ${city.split(",")[0]}—tap play & say hi ✨"`,
      voiceDuration: 10 + (idx % 8),
      image: portraits[idx % portraits.length],
      initial: fname[0]
    });
  });
})();

const TICKER_MESSAGES = [
  '<strong>Brooklyn • New York, NY:</strong> "Opened a private HD cam room..."',
  '<strong>Mia • Miami, FL:</strong> "Just sent a Super Spark to a local match!"',
  '<strong>Sophia • Los Angeles, CA:</strong> "Joined the Sunset Vibes Live Room"',
  '<strong>Noah • Austin, TX:</strong> "Started a 1080p Voice & Video session"'
];

function safeGet(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors on restricted file:// origins
  }
}

function safeParse(raw, fallback) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

let state = {
  gender: "women",
  region: "all",
  currentIndex: 0,
  matches: ["Chloe, 23 (Miami, FL)", "Hannah K. (Los Angeles, CA)", "Sophia R. (New York, NY)"],
  voicePlaying: false,
  voiceTimerId: null,
  voiceRemaining: 14,
  tickerIndex: 0,
  audioCtx: null,
  synthInterval: null,
  sparks: Number(safeGet("pd_sparks", "5")),
  streak: Number(safeGet("pd_streak", "3")),
  savedIds: safeParse(safeGet("pd_saved", "[]"), []),
  votedPolls: safeParse(safeGet("pd_polls", "{}"), {}),
  flashSeconds: 272
};

// DOM Elements
const profileCard = document.getElementById("profileCard");
const profileImage = document.getElementById("profileImage");
const profileFallback = document.getElementById("profileFallback");
const profileOnline = document.getElementById("profileOnline");
const profileMatch = document.getElementById("profileMatch");
const profileName = document.getElementById("profileName");
const profileLocation = document.getElementById("profileLocation");
const profileBio = document.getElementById("profileBio");
const profileTags = document.getElementById("profileTags");

const matchBreakdownBtn = document.getElementById("matchBreakdownBtn");
const matchBreakdown = document.getElementById("matchBreakdown");
const barMusic = document.getElementById("barMusic");
const barNight = document.getElementById("barNight");
const barSpont = document.getElementById("barSpont");
const valMusic = document.getElementById("valMusic");
const valNight = document.getElementById("valNight");
const valSpont = document.getElementById("valSpont");

const liveAvatars = document.getElementById("liveAvatars");
const vibeChips = document.querySelectorAll(".vibe-chip");

const voiceQuote = document.getElementById("voiceQuote");
const voiceTimer = document.getElementById("voiceTimer");
const voicePlayBtn = document.getElementById("voicePlayBtn");
const voicePlayIcon = document.getElementById("voicePlayIcon");
const waveform = document.getElementById("waveform");

const regionSelect = document.getElementById("regionSelect");
const segBtns = document.querySelectorAll(".seg-btn");
const matchesBtn = document.getElementById("matchesBtn");
const matchesCount = document.getElementById("matchesCount");
const tickerText = document.getElementById("tickerText");
const liveSinglesCount = document.getElementById("liveSinglesCount");
const streakDays = document.getElementById("streakDays");
const sparkBalance = document.getElementById("sparkBalance");
const saveProfileBtn = document.getElementById("saveProfileBtn");
const fomoLine = document.getElementById("fomoLine");
const pollQuestion = document.getElementById("pollQuestion");
const pollOptions = document.getElementById("pollOptions");
const flashTimer = document.getElementById("flashTimer");
const flashJoinBtn = document.getElementById("flashJoinBtn");

const matchToast = document.getElementById("matchToast");
const toastClose = document.getElementById("toastClose");
const toastName = document.getElementById("toastName");
const toastMessage = document.getElementById("toastMessage");

const modalBackdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

function getFilteredProfiles() {
  const filtered = PROFILES.filter((p) => {
    const genderOk = state.gender === "everyone" || p.gender === state.gender;
    const regionOk = state.region === "all" || p.city === state.region;
    return genderOk && regionOk;
  });
  return filtered.length ? filtered : PROFILES;
}

function getCurrentProfile() {
  const list = getFilteredProfiles();
  return list[state.currentIndex % list.length];
}

function renderLiveAvatars() {
  const current = getCurrentProfile();
  const filtered = getFilteredProfiles();
  const visible = filtered.slice(0, 10);
  const extraCount = Math.max(0, filtered.length - visible.length);

  liveAvatars.innerHTML =
    visible
      .map(
        (p) => `
      <button
        class="live-avatar-btn ${p.id === current.id ? "active" : ""}"
        data-profile-id="${p.id}"
        title="${p.name} • ${p.city}"
        type="button"
      >
        <img src="${p.image}" alt="${p.name}" />
      </button>
    `
      )
      .join("") +
    (extraCount > 0 ? `<span class="live-avatar-more">+${extraCount}</span>` : "");

  liveAvatars.querySelectorAll(".live-avatar-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = Number(btn.dataset.profileId);
      const target = PROFILES.find((p) => p.id === targetId);
      if (!target) return;

      // Ensure filters include the clicked person
      if (state.gender !== "everyone" && state.gender !== target.gender) {
        state.gender = "everyone";
        segBtns.forEach((b) => {
          b.classList.toggle("active", b.dataset.gender === "everyone");
          b.setAttribute("aria-selected", String(b.dataset.gender === "everyone"));
        });
      }
      if (state.region !== "all" && state.region !== target.city) {
        state.region = "all";
        regionSelect.value = "all";
      }
      const list = getFilteredProfiles();
      state.currentIndex = Math.max(0, list.findIndex((p) => p.id === targetId));
      renderProfile();
    });
  });
}

let switchTimer = null;

function renderProfile() {
  const p = getCurrentProfile();
  stopVoiceNote();
  matchBreakdown.hidden = true;
  clearTimeout(switchTimer);

  profileCard.classList.add("switching");
  switchTimer = setTimeout(() => {
    profileImage.style.display = "block";
    profileImage.src = p.image;
    profileImage.alt = p.name;
    profileFallback.textContent = p.initial;
    profileOnline.textContent = p.online;
    fomoLine.textContent = p.fomo;
    profileMatch.textContent = p.match;
    saveProfileBtn.classList.toggle("saved", state.savedIds.includes(p.id));
    renderPoll(p);
    profileName.textContent = p.name;
    profileLocation.textContent = `📍 ${p.city} • ${p.role}`;
    profileBio.textContent = p.bio;
    profileTags.innerHTML = p.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("");

    barMusic.style.width = `${p.scores.music}%`;
    barNight.style.width = `${p.scores.night}%`;
    barSpont.style.width = `${p.scores.spont}%`;
    valMusic.textContent = `${p.scores.music}%`;
    valNight.textContent = `${p.scores.night}%`;
    valSpont.textContent = `${p.scores.spont}%`;

    voiceQuote.textContent = p.voiceQuote;
    state.voiceRemaining = p.voiceDuration;
    voiceTimer.textContent = formatTime(state.voiceRemaining);

    renderLiveAvatars();
    updateStreakUI();
    profileCard.classList.remove("switching");
  }, 150);
}

function updateStreakUI() {
  streakDays.textContent = state.streak;
  sparkBalance.textContent = state.sparks;
  safeSet("pd_sparks", String(state.sparks));
  safeSet("pd_streak", String(state.streak));
}

function renderPoll(p) {
  pollQuestion.textContent = p.poll.q;
  const voted = state.votedPolls[p.id];
  const pctA = voted === "a" ? Math.min(95, p.poll.pctA + 2) : p.poll.pctA;
  const pctB = 100 - pctA;

  pollOptions.innerHTML = `
    <button class="poll-opt ${voted === "a" ? "voted" : ""}" data-choice="a" type="button">
      <span>${p.poll.a}</span>
      <span>${voted ? `${pctA}%` : ""}</span>
    </button>
    <button class="poll-opt ${voted === "b" ? "voted" : ""}" data-choice="b" type="button">
      <span>${p.poll.b}</span>
      <span>${voted ? `${pctB}%` : ""}</span>
    </button>
  `;

  pollOptions.querySelectorAll(".poll-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      const firstVote = !state.votedPolls[p.id];
      state.votedPolls[p.id] = btn.dataset.choice;
      safeSet("pd_polls", JSON.stringify(state.votedPolls));
      if (firstVote) {
        state.sparks += 1;
        updateStreakUI();
        showToast("Poll Bonus ⚡", `"You voted! Earned +1 Free Super Spark."`);
      }
      renderPoll(p);
    });
  });
}

saveProfileBtn.addEventListener("click", () => {
  const p = getCurrentProfile();
  if (state.savedIds.includes(p.id)) {
    state.savedIds = state.savedIds.filter((id) => id !== p.id);
    saveProfileBtn.classList.remove("saved");
  } else {
    state.savedIds.push(p.id);
    saveProfileBtn.classList.add("saved");
    showToast("Saved 🔖", `"${p.name} added to your Saved list."`);
  }
  safeSet("pd_saved", JSON.stringify(state.savedIds));
});

profileImage.addEventListener("error", () => {
  profileImage.style.display = "none";
});

// 3D Tilt & Spotlight Tracking
profileCard.addEventListener("mousemove", (e) => {
  const rect = profileCard.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const rx = ((y / rect.height) - 0.5) * -6;
  const ry = ((x / rect.width) - 0.5) * 6;

  profileCard.style.setProperty("--mx", `${x}px`);
  profileCard.style.setProperty("--my", `${y}px`);
  profileCard.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
});

profileCard.addEventListener("mouseleave", () => {
  profileCard.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
});

matchBreakdownBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  matchBreakdown.hidden = !matchBreakdown.hidden;
});

// Vibe Theme Switcher
vibeChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    vibeChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    document.documentElement.setAttribute("data-vibe", chip.dataset.vibe);
  });
});

// Web Audio Gentle Synth for Voice Note Preview
function playSynthChime(step) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!state.audioCtx) state.audioCtx = new AudioCtx();
    if (state.audioCtx.state === "suspended") state.audioCtx.resume();

    const notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63];
    const freq = notes[step % notes.length];

    const osc = state.audioCtx.createOscillator();
    const gain = state.audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, state.audioCtx.currentTime);

    gain.gain.setValueAtTime(0.001, state.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.04, state.audioCtx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, state.audioCtx.currentTime + 0.45);

    osc.connect(gain);
    gain.connect(state.audioCtx.destination);
    osc.start();
    osc.stop(state.audioCtx.currentTime + 0.46);
  } catch {
    // Ignore audio restrictions if blocked
  }
}

function formatTime(sec) {
  const s = String(sec).padStart(2, "0");
  return `0:${s}`;
}

function stopVoiceNote() {
  state.voicePlaying = false;
  clearInterval(state.voiceTimerId);
  clearInterval(state.synthInterval);
  voicePlayIcon.textContent = "▶";
  waveform.classList.remove("playing");
}

function toggleVoiceNote() {
  if (state.voicePlaying) {
    stopVoiceNote();
    return;
  }
  const p = getCurrentProfile();
  if (state.voiceRemaining <= 0) {
    state.voiceRemaining = p.voiceDuration;
  }
  state.voicePlaying = true;
  voicePlayIcon.textContent = "⏸";
  waveform.classList.add("playing");

  let step = 0;
  playSynthChime(step++);
  state.synthInterval = setInterval(() => playSynthChime(step++), 600);

  state.voiceTimerId = setInterval(() => {
    state.voiceRemaining -= 1;
    voiceTimer.textContent = formatTime(Math.max(0, state.voiceRemaining));
    if (state.voiceRemaining <= 0) {
      stopVoiceNote();
      state.voiceRemaining = p.voiceDuration;
      voiceTimer.textContent = formatTime(state.voiceRemaining);
    }
  }, 1000);
}

voicePlayBtn.addEventListener("click", toggleVoiceNote);

function nextProfile() {
  const list = getFilteredProfiles();
  state.currentIndex = (state.currentIndex + 1) % list.length;
  renderProfile();
}

function showToast(title, msg) {
  toastName.textContent = title;
  toastMessage.textContent = msg;
  matchToast.style.display = "flex";
}

function addMatch(profile) {
  const label = `${profile.name} (${profile.city})`;
  if (!state.matches.includes(label)) {
    state.matches.unshift(label);
    matchesCount.textContent = state.matches.length;
  }
}

// Instant Match & Chat Buttons
function triggerSpark() {
  const p = getCurrentProfile();
  if (state.sparks <= 0) {
    openModal(
      "Out of Super Sparks ⚡",
      `<p>Vote on a profile's <strong>Tonight's Poll</strong> or claim your daily streak bonus to earn free Super Sparks!</p>
       <button class="modal-primary-btn" id="claimBonusBtn" type="button">Claim +3 Free Sparks</button>`
    );
    document.getElementById("claimBonusBtn").addEventListener("click", () => {
      state.sparks += 3;
      updateStreakUI();
      closeModal();
      showToast("Daily Bonus 🔥", '"+3 Super Sparks added to your balance!"');
    });
    return;
  }
  state.sparks -= 1;
  updateStreakUI();
  addMatch(p);
  showToast(p.name, `"⚡ You sent a Super Spark to ${p.name.split(",")[0]}!"`);
  nextProfile();
}

function triggerMatch() {
  const p = getCurrentProfile();
  addMatch(p);
  showToast(`Matched • ${p.name}`, `"💖 It's a match! Say hi to ${p.name.split(",")[0]} now."`);
  openChatModal(p);
}

document.getElementById("btnPass").addEventListener("click", nextProfile);
document.getElementById("btnSpark").addEventListener("click", triggerSpark);
document.getElementById("btnMatch").addEventListener("click", triggerMatch);
document.getElementById("btnChat").addEventListener("click", () => {
  openChatModal(getCurrentProfile());
});

// Keyboard Shortcuts
document.addEventListener("keydown", (e) => {
  if (!modalBackdrop.hidden) {
    if (e.key === "Escape") closeModal();
    return;
  }
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

  if (e.key === "ArrowLeft") nextProfile();
  else if (e.key === "ArrowRight") triggerMatch();
  else if (e.key === "ArrowUp") {
    e.preventDefault();
    triggerSpark();
  } else if (e.key.toLowerCase() === "c") {
    openChatModal(getCurrentProfile());
  } else if (e.code === "Space") {
    e.preventDefault();
    toggleVoiceNote();
  }
});

// Filters
segBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    segBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    state.gender = btn.dataset.gender;
    state.currentIndex = 0;
    renderProfile();
  });
});

regionSelect.addEventListener("change", (e) => {
  state.region = e.target.value;
  state.currentIndex = 0;
  renderProfile();
});

// Modals
function openModal(title, html) {
  modalTitle.textContent = title;
  modalBody.innerHTML = html;
  modalBackdrop.hidden = false;
}

function closeModal() {
  modalBackdrop.hidden = true;
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

function openChatModal(profile) {
  const chipsHtml = profile.icebreakers
    .map((text) => `<button class="icebreaker-chip" type="button">${text}</button>`)
    .join("");

  openModal(
    `Instant Chat • ${profile.name}`,
    `
    <div class="chat-box" id="chatBox">
      <div class="chat-msg them">Hey! Saw we matched (${profile.match}) ✨ How's your night going?</div>
    </div>
    <div class="icebreakers-row" aria-label="Smart Icebreakers">
      ${chipsHtml}
    </div>
    <form class="chat-form" id="chatForm">
      <input type="text" id="chatInput" placeholder="Send a message to ${profile.name.split(",")[0]}..." required />
      <button type="submit">Send</button>
    </form>
    `
  );

  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatBox = document.getElementById("chatBox");

  function sendChatMessage(text) {
    const myMsg = document.createElement("div");
    myMsg.className = "chat-msg me";
    myMsg.textContent = text;
    chatBox.appendChild(myMsg);
    chatBox.scrollTop = chatBox.scrollHeight;

    setTimeout(() => {
      const reply = document.createElement("div");
      reply.className = "chat-msg them";
      reply.textContent = "Love that energy 😊 Want to jump on a quick voice or video call?";
      chatBox.appendChild(reply);
      chatBox.scrollTop = chatBox.scrollHeight;
    }, 650);
  }

  modalBody.querySelectorAll(".icebreaker-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      sendChatMessage(chip.textContent);
      chip.remove();
    });
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    chatInput.value = "";
    sendChatMessage(text);
  });
}

document.querySelectorAll("[data-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.modal;
    const p = getCurrentProfile();
    const ADS_LINK = "https://auctionr.org/4/6f2e2cd09114c6a88810eed497f69e72";
    const map = {
      audio: {
        title: `Audio Call • ${p.name}`,
        body: `<p>Connecting encrypted HD voice call with <strong>${p.name}</strong> (${p.city})...</p>
               <button class="modal-primary-btn" onclick="window.open('${ADS_LINK}','_blank');document.getElementById('modalClose').click()">Start Audio Call</button>`
      },
      video: {
        title: `1080p Video Call • ${p.name}`,
        body: `<p>Preparing 1080p low-latency camera room with <strong>${p.name}</strong>.</p>
               <button class="modal-primary-btn" onclick="window.open('${ADS_LINK}','_blank');document.getElementById('modalClose').click()">Start Camera</button>`
      },
      rooms: {
        title: "Live US Chat Rooms",
        body: `<p>Active rooms right now:</p>
               <ul style="padding-left:18px;display:grid;gap:6px;">
                 <li>🌴 Miami Sunset Lounge (184 live)</li>
                 <li>🗽 NYC Late Night Rooftop (312 live)</li>
                 <li>🌊 LA PCH Night Drives (249 live)</li>
               </ul>
               <button class="modal-primary-btn" onclick="window.open('${ADS_LINK}','_blank');document.getElementById('modalClose').click()">Enter Lounge</button>`
      },
      vault: {
        title: `VIP Private Vault • ${p.name}`,
        body: `<p>Unlock private stories, verified photo sets, and priority SMS alerts from <strong>${p.name}</strong>.</p>
               <button class="modal-primary-btn" onclick="document.getElementById('modalClose').click()">Request Access</button>`
      }
    };
    openModal(map[type].title, map[type].body);
  });
});

matchesBtn.addEventListener("click", () => {
  const listHtml = state.matches.map((m) => `<li>💗 ${m}</li>`).join("");
  const savedProfiles = PROFILES.filter((p) => state.savedIds.includes(p.id));
  const savedHtml = savedProfiles.length
    ? savedProfiles.map((p) => `<li>🔖 ${p.name} (${p.city})</li>`).join("")
    : `<li style="color:#64748b;">No saved profiles yet — tap 🔖 on any card.</li>`;
  openModal(
    `Matches (${state.matches.length}) & Saved (${savedProfiles.length})`,
    `<strong style="font-size:0.75rem;color:#94a3b8;">RECENT MATCHES</strong>
     <ul style="list-style:none;display:grid;gap:8px;">${listHtml}</ul>
     <strong style="font-size:0.75rem;color:#94a3b8;margin-top:6px;">SAVED FOR LATER</strong>
     <ul style="list-style:none;display:grid;gap:8px;">${savedHtml}</ul>`
  );
});

flashJoinBtn.addEventListener("click", () => {
  openModal(
    "⚡ Flash Speed-Match Queue",
    `<p>Matching you with an online US single for a <strong>60-second live video intro</strong>...</p>
     <p style="color:#34d399;font-weight:600;">• 184 singles in queue right now</p>
     <button class="modal-primary-btn" onclick="window.open('https://auctionr.org/4/6f2e2cd09114c6a88810eed497f69e72','_blank');document.getElementById('modalClose').click()">Start 60s Match</button>`
  );
});

setInterval(() => {
  if (state.flashSeconds <= 0) state.flashSeconds = 300;
  state.flashSeconds -= 1;
  const m = String(Math.floor(state.flashSeconds / 60)).padStart(2, "0");
  const s = String(state.flashSeconds % 60).padStart(2, "0");
  flashTimer.textContent = `${m}:${s}`;
}, 1000);

document.getElementById("btnJoinRoom").addEventListener("click", () => {
  openModal(
    "Join Live Room Now",
    `<p>2,323 US Singles are active right now across 12 live stage rooms.</p>
     <button class="modal-primary-btn" onclick="window.open('https://auctionr.org/4/6f2e2cd09114c6a88810eed497f69e72','_blank');document.getElementById('modalClose').click()">Connect Instant Room</button>`
  );
});

toastClose.addEventListener("click", () => {
  matchToast.style.display = "none";
});

// Live Ticker & Singles Counter Simulation
setInterval(() => {
  state.tickerIndex = (state.tickerIndex + 1) % TICKER_MESSAGES.length;
  tickerText.innerHTML = TICKER_MESSAGES[state.tickerIndex];

  const base = 2320 + Math.floor(Math.random() * 14);
  liveSinglesCount.textContent = base.toLocaleString();
}, 4500);

// Initial render
renderProfile();
