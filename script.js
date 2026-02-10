const QUESTIONS = [
  {
    q: "1/10 — ¿Te acuerdas del primer día que nos conocimos? 💫 (Yo sí… y desde ahí ya supe que eras especial)",
    img: "images/1.jpeg",
  },
  {
    q: "2/10 — Esta fue en tu casa… no era un momentazo, pero a mí me encanta porque estabas tú conmigo❤️ ¿Te gusta también?",
    img: "images/2.jpg",
  },
  {
    q: "3/10 — El Monstro 🚐 ¿Me prometes más aventuras con él, aunque sea con sueño y pelo loco, modo hippie?",
    img: "images/3.jpeg",
  },
  {
    q: "4/10 — Granada… ¿Te acuerdas lo bonito que fue nuestro primer viaje juntos?",
    img: "images/4.jpeg",
  },
  {
    q: "5/10 — Veranitoooo 😎🌊 ¿Repetimos playa, risas, enfados pero siempre momento estepeciales juntos?",
    img: "images/5.jpeg",
  },
  {
    q: "6/10 — Primer viaje a Londres 🇬🇧 ¿Sabías que contigo hasta el frío se siente calentito?",
    img: "images/6.jpeg",
  },
  {
    q: "7/10 — Navidad y yo haciendo el tonto 😅🎄 ¿Me quieres igual aunque te “rompa la espalda” con mis besos? (un dia te rompere la espalda jeje)😂❤️",
    img: "images/7.jpeg",
  },
  {
    q: "8/10 — Segundo viaje a Londres  ¿Te das cuenta de que contigo siempre quiero repetir? aunque la compañia fue un poco complicado jeje",
    img: "images/8.jpeg",
  },
  {
    q: "9/10 — Ese mirador en Londres… estaba chulo ehh ¿Te imaginas todo lo que nos queda por ver juntos?",
    img: "images/9.jpeg",
  },
  {
    q: "10/10 — Portugal, Peniche con el Monstro 🌊🚐… última y la importante: ¿me eliges hoy y siempre? 💗",
    img: "images/10.jpeg",
  },
];

const FINAL = {
  title: "Tú eres mi princesita, dragoncito de fuego. MI TODO 🌹💗",
  text:
    "Gracias por cada viaje, cada foto, cada risa y cada día normal que contigo se vuelve especial. " +
    "Me encanta nuestra historia: desde el primer día, tu casa, el Monstro, Granada, el veranito, Londres (dos veces 😌), " +
    "la Navidad haciendo el tonto… y Portugal. " +
    "Quiero seguir sumando capítulos contigo: donde sea, como sea, pero contigo. " +
    "Gracias por ser siempre mi paz y mi todo."+
    "Quiero que sepas que esto le he hecho con amor y teniendo en la cabeza siempre de que te iba a encantar y espero que haya sido asi."+
    "Te amo. y de verdad muchas gracias por todo. FELIZ SAN VALENTIN 🌹💗🌹💗",
};

let index = 0;
let yesCount = 0;

const photo = document.getElementById("photo");
const question = document.getElementById("question");
const hint = document.getElementById("hint");
const mini = document.getElementById("mini");
const bar = document.getElementById("bar");

const actions = document.getElementById("actions");
const final = document.getElementById("final");
const finalTitle = document.getElementById("finalTitle");
const finalText = document.getElementById("finalText");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const restartBtn = document.getElementById("restartBtn");

function setProgress() {
  const pct = Math.round((index / QUESTIONS.length) * 100);
  bar.style.width = `${pct}%`;
}

function render() {
  setProgress();

  if (index >= QUESTIONS.length) {
    // show final
    document.querySelector(".content").classList.add("hidden");
    final.classList.remove("hidden");
    bar.style.width = "100%";

    finalTitle.textContent = FINAL.title;
    finalText.textContent = FINAL.text;

    return;
  }

  // show question
  document.querySelector(".content").classList.remove("hidden");
  final.classList.add("hidden");

  const item = QUESTIONS[index];
  photo.src = item.img;
  question.textContent = item.q;

  mini.textContent = `Pregunta ${index + 1} de ${QUESTIONS.length} · “Sí” elegidos: ${yesCount}`;
}

function answer(isYes) {
  if (isYes) {
    yesCount++;
    mini.textContent = "😍 Lo sabía…";
  } else {
    mini.textContent = "😅 Vale… pero igual te quiero.";
  }

  // pequeño delay para que se note el feedback
  setTimeout(() => {
    index++;
    render();
  }, 450);
}

yesBtn.addEventListener("click", () => answer(true));
noBtn.addEventListener("click", () => answer(false));

restartBtn.addEventListener("click", () => {
  index = 0;
  yesCount = 0;
  render();
});

// primera carga
render();