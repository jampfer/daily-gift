const CONFIG = {
  // Set this to the first date the gift should be active (YYYY-MM-DD).
  startDate: "2026-12-24",
  // Keep this value fixed once the gift is launched.
  rotationSeed: "a-little-something-for-mom-v1"
};

const datePicker = document.querySelector("#datePicker");
const todayButton = document.querySelector("#todayButton");
const previousButton = document.querySelector("#previousDay");
const nextButton = document.querySelector("#nextDay");

let images = [];
let songs = [];
let currentDate = startOfDay(new Date());

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function dayDifference(a, b) {
  return Math.round((startOfDay(a) - startOfDay(b)) / 86400000);
}
function seededShuffle(items, seedText) {
  // Deterministic PRNG: every device gets the same shuffled deck.
  let seed = 2161;
  for (const char of seedText) seed = (seed * 31 + char.charCodeAt(0)) >>> 0;
  function random() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function getImageForDate(date) {
  const start = new Date(`${CONFIG.startDate}T00:00:00`);
  const day = dayDifference(date, start);
  if (day < 0 || images.length === 0) return null;
  const deck = seededShuffle(images, CONFIG.rotationSeed);
  return deck[day % deck.length];
}
function getSongForDate(date) {
  const monthDay = `${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
  return songs.find(song => song.day === monthDay) || null;
}
function render(date) {
  currentDate = startOfDay(date);
  const item = getImageForDate(currentDate);
  const month = currentDate.toLocaleDateString(undefined, { month: "long" });
  document.querySelector("#dateMonth").textContent = month;
  document.querySelector("#dateDay").textContent = currentDate.getDate();
  document.querySelector("#dateYear").textContent = currentDate.getFullYear();
  document.querySelector("#dayLabel").textContent = dateKey(currentDate) === dateKey(new Date()) ? "A MOMENT TO KEEP" : "FROM THE MEMORY BOOK";
  datePicker.value = dateKey(currentDate);
  datePicker.max = dateKey(new Date());

  const image = document.querySelector("#dailyImage");
  if (item) {
    image.src = item.url;
    image.alt = item.alt || "A photograph selected for this day";
    document.querySelector("#dailyQuote").textContent = item.quote;
    document.querySelector("#quoteAttribution").textContent = item.attribution ? `— ${item.attribution}` : "";
  } else {
    image.removeAttribute("src");
    image.alt = "";
    document.querySelector("#dailyQuote").textContent = "The first page of this little daily gift is waiting to be written.";
    document.querySelector("#quoteAttribution").textContent = "";
  }

  const song = getSongForDate(currentDate);
  const songSection = document.querySelector("#songSection");
  songSection.hidden = !song;
  if (song) {
    document.querySelector("#songTitle").textContent = song.title;
    document.querySelector("#songArtist").textContent = song.artist;
    document.querySelector("#songLink").href = song.youtubeUrl;
  }
  previousButton.disabled = dayDifference(currentDate, new Date(`${CONFIG.startDate}T00:00:00`)) <= 0;
  nextButton.disabled = dateKey(currentDate) >= dateKey(new Date());
}
async function init() {
  try {
    const [imageResponse, songResponse] = await Promise.all([
      fetch("./data/images.json"), fetch("./data/songs.json")
    ]);
    if (!imageResponse.ok || !songResponse.ok) throw new Error("Could not load data files.");
    images = await imageResponse.json();
    songs = await songResponse.json();
    render(currentDate);
  } catch (error) {
    document.querySelector("#dailyQuote").textContent = "Please run this site through a local web server or GitHub Pages so its data files can load.";
    console.error(error);
  }
}

datePicker.addEventListener("change", () => {
  if (datePicker.value) render(new Date(`${datePicker.value}T00:00:00`));
});
todayButton.addEventListener("click", () => render(new Date()));
previousButton.addEventListener("click", () => { const d = new Date(currentDate); d.setDate(d.getDate()-1); render(d); });
nextButton.addEventListener("click", () => { const d = new Date(currentDate); d.setDate(d.getDate()+1); render(d); });

init();
