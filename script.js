// COACHAI
// Demo aplikace – data se ukládají lokálně v prohlížeči.

const STORAGE = {
trainings: "coachai_trainings",
planner: "coachai_planner",
settings: "coachai_settings"
};

const readData = (key, fallback) => {
try {
const value = JSON.parse(localStorage.getItem(key));
return value ?? fallback;
} catch {
return fallback;
}
};

let trainings = readData(STORAGE.trainings, []);
let planner = readData(STORAGE.planner, []);

let settings = readData(STORAGE.settings, {
coachName: "",
teamName: ""
});

let currentFilter = "Vše";

const exercises = [
{
name: "Přihrávky v trojúhelníku",
category: "Přihrávky",
time: "12 minut",
icon: "🔺",
description: "Hráči si přihrávají ve trojúhelníku a po přihrávce mění pozici."
},
{
name: "Slalom s míčem",
category: "Technika",
time: "10 minut",
icon: "⚽",
description: "Hráči vedou míč mezi kužely a procvičují kontrolu míče."
},
{
name: "Zakončení po centru",
category: "Zakončení",
time: "15 minut",
icon: "🥅",
description: "Hráči zakončují po přihrávce z krajního prostoru."
},
{
name: "Rondo 4 na 1",
category: "Přihrávky",
time: "12 minut",
icon: "🔄",
description: "Čtyři hráči drží míč proti jednomu napadajícímu hráči."
},
{
name: "Sprinty na signál",
category: "Kondice",
time: "8 minut",
icon: "🏃",
description: "Hráči reagují na trenérův signál a krátce akcelerují."
},
{
name: "Souboj 1 na 1",
category: "Technika",
time: "12 minut",
icon: "⚔️",
description: "Útočník se snaží překonat obránce a dostat se do cílové zóny."
},
{
name: "Střelba z hranice vápna",
category: "Zakončení",
time: "15 minut",
icon: "🎯",
description: "Hráči přijmou přihrávku a zakončují na branku."
},
{
name: "Obranný blok",
category: "Obrana",
time: "15 minut",
icon: "🛡️",
description: "Hráči se učí držet kompaktní obranné postavení."
},
{
name: "Přepínání po ztrátě",
category: "Obrana",
time: "12 minut",
icon: "↔️",
description: "Po ztrátě míče tým rychle reaguje a snaží se jej získat zpět."
},
{
name: "Vedení míče v prostoru",
category: "Technika",
time: "10 minut",
icon: "⚽",
description: "Hráči vedou míč ve vymezeném prostoru a reagují na pokyny."
},
{
name: "Malá hra 4 na 4",
category: "Kondice",
time: "15 minut",
icon: "🏟️",
description: "Malá hra podporující pohyb, rozhodování a spolupráci."
},
{
name: "Přihrávka a pohyb",
category: "Přihrávky",
time: "12 minut",
icon: "👟",
description: "Hráč po přihrávce hledá nový prostor pro další spolupráci."
}
];

const trainingBlocks = {
"přihrávky": [
{
name: "Rozcvičení s míčem",
percent: 0.2,
description: "Lehký pohyb s míčem, změny směru a jednoduché přihrávky ve dvojicích."
},
{
name: "Přihrávky v trojúhelníku",
percent: 0.3,
description: "Přihrávky na krátkou vzdálenost, první dotek a pohyb po přihrávce."
},
{
name: "Rondo",
percent: 0.3,
description: "Hra na držení míče s omezeným počtem doteků podle schopností hráčů."
},
{
name: "Závěrečná hra",
percent: 0.2,
description: "Malá hra se zaměřením na hledání volného spoluhráče."
}
],

"vedení míče": [
{
name: "Pohybové rozcvičení",
percent: 0.2,
description: "Lehký běh, změny směru a vedení míče v prostoru."
},
{
name: "Slalom s míčem",
percent: 0.3,
description: "Vedení míče oběma nohama mezi kužely."
},
{
name: "Souboje 1 na 1",
percent: 0.3,
description: "Změny směru, finty a překonání soupeře."
},
{
name: "Závěrečná hra",
percent: 0.2,
description: "Malá hra s důrazem na individuální práci s míčem."
}
],

"zakončení": [
{
name: "Rozcvičení",
percent: 0.2,
description: "Pohybové rozcvičení a jednoduchá práce s míčem."
},
{
name: "Střelba po přihrávce",
percent: 0.3,
description: "Převzetí míče a zakončení na branku."
},
{
name: "Zakončení po centru",
percent: 0.3,
description: "Načasování náběhu a zakončení po přihrávce z kraje."
},
{
name: "Závěrečná hra",
percent: 0.2,
description: "Hra s důrazem na vytváření střeleckých příležitostí."
}
],

"spolupráce": [
{
name: "Rozcvičení ve dvojicích",
percent: 0.2,
description: "Pohybové rozcvičení a spolupráce ve dvojicích."
},
{
name: "Přihrávky a pohyb",
percent: 0.3,
description: "Hráči po přihrávce mění prostor a nabízejí se."
},
{
name: "Kombinační hra",
percent: 0.3,
description: "Spolupráce v menších skupinách a hledání volného hráče."
},
{
name: "Závěrečná hra",
percent: 0.2,
description: "Malá týmová hra se zaměřením na komunikaci."
}
],

"technika": [
{
name: "Pohybové rozcvičení",
percent: 0.2,
description: "Zahřátí a jednoduché technické úkoly s míčem."
},
{
name: "Technika s míčem",
percent: 0.3,
description: "Vedení míče, změny směru a práce s oběma nohama."
},
{
name: "První dotek",
percent: 0.3,
description: "Převzetí míče do volného prostoru a navazující činnost."
},
{
name: "Závěrečná hra",
percent: 0.2,
description: "Hra s důrazem na využití procvičených technických dovedností."
}
],

"obrana": [
{
name: "Pohybové rozcvičení",
percent: 0.2,
description: "Zahřátí a jednoduchá pohybová příprava."
},
{
name: "Postavení obránce",
percent: 0.3,
description: "Správné postavení, odstup a práce s těžištěm."
},
{
name: "Souboje 1 na 1",
percent: 0.3,
description: "Nácvik bránění a bezpečného vytlačování soupeře z prostoru."
},
{
name: "Závěrečná hra",
percent: 0.2,
description: "Malá hra s důrazem na organizaci obrany."
}
]
};

function saveAll() {
localStorage.setItem(
STORAGE.trainings,
JSON.stringify(trainings)
);

localStorage.setItem(
STORAGE.planner,
JSON.stringify(planner)
);

localStorage.setItem(
STORAGE.settings,
JSON.stringify(settings)
);
}

function showPage(page) {
document.querySelectorAll(".page").forEach(section => {
section.classList.remove("active");
});

document.querySelectorAll(".nav-btn").forEach(button => {
button.classList.remove("active");
});

const selected = document.getElementById(page);

if (!selected) return;

selected.classList.add("active");

const nav = document.querySelector(
`.nav-btn[data-page="${page}"]`
);

if (nav) nav.classList.add("active");

const titles = {
dashboard: "Přehled",
generator: "Generátor tréninků",
exercises: "Knihovna cvičení",
planner: "Týdenní plánovač",
history: "Historie",
settings: "Nastavení"
};

document.getElementById("pageTitle").textContent =
titles[page] || "CoachAI";

renderAll();
}

document.querySelectorAll(".nav-btn").forEach(button => {
button.addEventListener("click", () => {
showPage(button.dataset.page);
});
});

// GENEROVÁNÍ TRÉNINKU

document.getElementById("trainingForm").addEventListener(
"submit",
event => {
event.preventDefault();

const age = document.getElementById("age").value;

const duration = Number(
document.getElementById("duration").value
);

const players = Number(
document.getElementById("players").value
);

const focus = document.getElementById("focus").value;
const level = document.getElementById("level").value;

if (!Number.isInteger(players) || players < 4 || players > 30) {
alert("Zadej počet hráčů od 4 do 30.");
return;
}

const blocks = trainingBlocks[focus];

const plan = blocks.map(block => ({
...block,
minutes: Math.round(duration * block.percent)
}));

const training = {
id: Date.now(),
age,
duration,
players,
focus,
level,
date: new Date().toLocaleDateString("cs-CZ"),
blocks: plan
};

displayTraining(training);
}
);

function displayTraining(training) {
const container = document.getElementById("generatedResult");

const blockHTML = training.blocks.map((block, index) => `
<div class="exercise-block">
<h3>${index + 1}. ${escapeHTML(block.name)}
· ${block.minutes} min</h3>
<p>${escapeHTML(block.description)}</p>
</div>
`).join("");

container.innerHTML = `
<div class="generated-card">
<h2>⚽ ${escapeHTML(training.focus.toUpperCase())}</h2>

<p>
${escapeHTML(training.age)} ·
${training.duration} minut ·
${training.players} hráčů ·
${escapeHTML(training.level)}
</p>

${blockHTML}

<div class="item-actions">
<button class="primary-btn" onclick="saveTraining(${training.id})">
Uložit trénink
</button>

<button class="secondary-btn" onclick="window.print()">
Vytisknout
</button>
</div>
</div>
`;

container.scrollIntoView({
behavior: "smooth",
block: "start"
});

window.currentTraining = training;
}

function saveTraining(id) {
const training = window.currentTraining;

if (!training || training.id !== id) return;

if (trainings.some(item => item.id === id)) {
alert("Tento trénink už máš uložený.");
return;
}

trainings.unshift(training);

saveAll();
renderAll();

alert("Trénink byl uložen!");
}

function deleteTraining(id) {
if (!confirm("Opravdu chceš smazat tento trénink?")) return;

trainings = trainings.filter(item => item.id !== id);

saveAll();
renderAll();
}

// HISTORIE

function renderTrainings() {
const html = trainings.map(training => `
<div class="training-item">
<div>
<h3>${escapeHTML(training.focus)} – ${escapeHTML(training.age)}</h3>
<p>
${escapeHTML(training.date)} ·
${training.duration} minut ·
${training.players} hráčů
</p>
</div>

<div class="item-actions">
<button class="small-btn" onclick="loadTraining(${training.id})">
Otevřít
</button>

<button class="small-btn" onclick="deleteTraining(${training.id})">
Smazat
</button>
</div>
</div>
`).join("");

const empty = `
<div class="empty-state">
Zatím nemáš uložené žádné tréninky.
</div>
`;

document.getElementById("historyList").innerHTML =
html || empty;

document.getElementById("recentTrainings").innerHTML =
trainings.slice(0, 3).map(training => `
<div class="training-item">
<div>
<h3>${escapeHTML(training.focus)} – ${escapeHTML(training.age)}</h3>
<p>
${escapeHTML(training.date)} ·
${training.duration} minut
</p>
</div>

<button class="small-btn" onclick="loadTraining(${training.id})">
Otevřít
</button>
</div>
`).join("") || empty;
}

function loadTraining(id) {
const training = trainings.find(item => item.id === id);

if (!training) return;

showPage("generator");
displayTraining(training);
}

// CVIČENÍ

function renderExercises() {
const search = document.getElementById("exerciseSearch")
.value.trim().toLowerCase();

const filtered = exercises.filter(exercise => {
const matchesSearch =
exercise.name.toLowerCase().includes(search) ||
exercise.description.toLowerCase().includes(search);

const matchesCategory =
currentFilter === "Vše" ||
exercise.category === currentFilter;

return matchesSearch && matchesCategory;
});

document.getElementById("exerciseGrid").innerHTML =
filtered.map(exercise => `
<div class="exercise-card">
<div class="exercise-icon">${exercise.icon}</div>

<h3>${escapeHTML(exercise.name)}</h3>

<p>${escapeHTML(exercise.description)}</p>

<div class="exercise-meta">
${escapeHTML(exercise.category)} ·
${escapeHTML(exercise.time)}
</div>
</div>
`).join("") ||
`<div class="empty-state">Žádná cvičení nebyla nalezena.</div>`;
}

document.getElementById("exerciseSearch").addEventListener(
"input",
renderExercises
);

document.querySelectorAll(".filter-btn").forEach(button => {
button.addEventListener("click", () => {
document.querySelectorAll(".filter-btn").forEach(item => {
item.classList.remove("active");
});

button.classList.add("active");

currentFilter = button.dataset.filter;

renderExercises();
});
});

// TÝDENNÍ PLÁNOVAČ

function addPlannerItem() {
const day = document.getElementById("plannerDay").value;
const time = document.getElementById("plannerTime").value;

const focus = document.getElementById("plannerFocus")
.value.trim();

if (!focus) {
alert("Vyplň zaměření tréninku.");
return;
}

planner.push({
id: Date.now(),
day,
time,
focus
});

saveAll();
renderPlanner();

document.getElementById("plannerFocus").value = "";
}

function deletePlannerItem(id) {
planner = planner.filter(item => item.id !== id);

saveAll();
renderPlanner();
}

function renderPlanner() {
const days = [
"Pondělí",
"Úterý",
"Středa",
"Čtvrtek",
"Pátek",
"Sobota",
"Neděle"
];

const sorted = planner.slice().sort((a, b) => {
return days.indexOf(a.day) - days.indexOf(b.day) ||
a.time.localeCompare(b.time);
});

document.getElementById("plannerList").innerHTML =
sorted.map(item => `
<div class="planner-item">
<div>
<strong>
${escapeHTML(item.day)} ·
${escapeHTML(item.time)}
</strong>

<p>${escapeHTML(item.focus)}</p>
</div>

<button class="small-btn" onclick="deletePlannerItem(${item.id})">
Smazat
</button>
</div>
`).join("") ||
`<div class="empty-state">Zatím nemáš naplánované žádné tréninky.</div>`;
}

// NASTAVENÍ

function saveSettings() {
settings.coachName =
document.getElementById("coachName").value.trim();

settings.teamName =
document.getElementById("teamName").value.trim();

saveAll();

alert("Nastavení bylo uloženo.");
}

function loadSettings() {
document.getElementById("coachName").value =
settings.coachName || "";

document.getElementById("teamName").value =
settings.teamName || "";
}

function clearData() {
const confirmed = confirm(
"Opravdu chceš smazat všechna uložená data CoachAI?"
);

if (!confirmed) return;

Object.values(STORAGE).forEach(key => {
localStorage.removeItem(key);
});

trainings = [];
planner = [];

settings = {
coachName: "",
teamName: ""
};

saveAll();
loadSettings();
renderAll();

alert("Lokální data byla smazána.");
}

// POMOCNÉ FUNKCE

function escapeHTML(value) {
return String(value).replace(/[&<>"']/g, char => ({
"&": "&amp;",
"<": "&lt;",
">": "&gt;",
'"': "&quot;",
"'": "&#039;"
})[char]);
}

function renderStats() {
document.getElementById("statTrainings").textContent =
trainings.length;

document.getElementById("statExercises").textContent =
exercises.length;
}

function renderAll() {
renderStats();
renderTrainings();
renderExercises();
renderPlanner();
}

// SPUŠTĚNÍ APLIKACE

loadSettings();
renderAll();
