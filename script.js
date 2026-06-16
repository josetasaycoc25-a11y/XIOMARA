const START_DATE = new Date("2025-02-17T00:00:00");
const CARTA = "Mi niña Xiomara:\n\nHoy que cumplimos 1 año y 4 meses, o mejor dicho 16 meses, quiero escribirte algo que salga de mí, de todo lo que siento y de todo lo que a veces no sé decirte como quisiera.\n\nEn este tiempo has hecho que me sienta una de las personas más felices del mundo. Llegaste a mi vida de una forma tan especial que, sin darme cuenta, empezaste a cambiar muchas cosas en mí. Me hiciste sentir amado, acompañado, escuchado y cuidado. Y por eso quiero que tú también te sientas así conmigo: amada, segura, valorada, protegida y feliz.\n\nQuiero cuidar de ti. Quiero que encuentres en mí un apoyo para cualquier momento, sin importar la circunstancia. Quiero que sepas que estoy para ti, en tus días buenos, en tus días difíciles, cuando quieras hablar, cuando quieras llorar, cuando quieras reír o cuando simplemente necesites sentir que no estás sola. Tú sabes que por ti, lo que sea, my love.\n\nConocerte más de cerca me ha hecho entenderte mejor y admirarte mucho más. He podido descubrir la hermosa persona que eres, el gran corazón que tienes y esa forma tan tuya de animarme, de sacarme una sonrisa y de alentarme cuando lo necesito. Hay algo en ti que me calma, que me hace sentir en casa, que me hace querer ser mejor.\n\nTambién quiero pedirte perdón, amor. Perdón por las veces en las que no he sabido demostrarte todo lo que siento, por las veces en las que pude escucharte mejor, cuidarte mejor o quererte de una forma más bonita. A veces siento que no soy suficiente porque quisiera darte mucho más, pero créeme que mi intención siempre es amarte de verdad, aprender, mejorar y hacerte sentir lo importante que eres para mí.\n\nGracias por todo lo que haces por mí. Gracias por intentar verme bien, por preocuparte, por quedarte, por darme seguridad y por hacerme sentir amado incluso cuando yo mismo estoy hecho un caos. Hay detalles tuyos que quizá parecen pequeños, pero para mí significan demasiado, porque me recuerdan que tengo a mi lado a alguien que vale muchísimo.\n\nA veces me pongo a pensar en cómo cambió mi vida desde que llegaste tú, mi tormento y mi destello. Llegaste a curar heridas que tú no creaste y a mostrarme una forma de amor que no solo se dice, sino que se cuida, se protege, se valora y se demuestra.\n\nSi pudiera pedir un deseo, sería poder pasar mucho más tiempo contigo, seguir creciendo juntos, seguir aprendiendo el uno del otro y seguir construyendo algo bonito, fuerte y real. Porque aunque no somos perfectos, lo nuestro tiene algo especial, algo que se siente, algo que vale la pena cuidar todos los días.\n\nMe gusta pensar en todo lo que hemos vivido en estos 16 meses: nuestras risas, nuestras conversaciones, nuestros abrazos, nuestras salidas, los momentos tranquilos, los silencios en los que igual nos entendemos, las veces que nos perdonamos y volvimos a elegirnos. Todo eso también es amor. Todo eso también es nuestra historia.\n\nGracias por hacerme sentir seguro. Gracias por ser el refugio de mi lado más vulnerable. Contigo siento que puedo ser yo, sin filtros, sin miedo y sin tener que fingir que todo está bien. Quiero que tú también puedas sentir eso conmigo, que sepas que mi amor por ti no depende de un día perfecto, sino de las ganas que tengo de seguir contigo incluso cuando toca mejorar.\n\nPrometo esforzarme más. Prometo escucharte con más amor, cuidar tus sentimientos, valorar lo que haces por mí y demostrarte con hechos que quiero estar contigo. Prometo seguir aprendiendo a amarte como mereces, porque tú no mereces menos que un amor sincero, bonito y real.\n\nTe amo con el alma, porque esa nunca muere, igual que mi amor por ti. Te amo por lo que eres, por lo que me haces sentir y por todo lo que aún quiero vivir a tu lado.\n\nFeliz 16 meses, mi niña. Gracias por ser mi paz, mi alegría, mi fuerza y mi lugar favorito. Que este sea solo un capítulo más de todo lo hermoso que nos falta vivir juntos.\n\nCon todo mi amor,\nJosé 💜";

const $ = (selector) => document.querySelector(selector);

const loader = $("#loader");
const music = $("#musica");
const musicBtn = $("#musicBtn");
const surpriseBtn = $("#surpriseBtn");
const heartsLayer = $("#heartsLayer");
const gallery = $("#gallery");
const modal = $("#photoModal");
const modalImg = $("#modalImg");
const modalCaption = $("#modalCaption");
const modalClose = $("#modalClose");
const toast = $("#toast");
const letterText = $("#letterText");
const writeAgainBtn = $("#writeAgainBtn");
const instantLetterBtn = $("#instantLetterBtn");
const localMusicInput = $("#localMusicInput");
const softMelodyBtn = $("#softMelodyBtn");
const vinyl = document.querySelector(".vinyl");

function iniciarPrograma() {
  if (loader) setTimeout(() => loader.classList.add("hide"), 900);
  crearGaleria();
  actualizarContador();
  setInterval(actualizarContador, 1000);
  escribirCarta();
  iniciarReveals();
  lanzarCorazonesAutomaticos();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarPrograma);
} else {
  iniciarPrograma();
}

// Seguridad extra: si algo externo demora, igual se oculta la pantalla de carga.
setTimeout(() => {
  if (loader) loader.classList.add("hide");
}, 2500);

function actualizarContador() {
  const now = new Date();
  const totalSeconds = Math.max(0, Math.floor((now - START_DATE) / 1000));

  let months = (now.getFullYear() - START_DATE.getFullYear()) * 12 + (now.getMonth() - START_DATE.getMonth());
  const temp = new Date(START_DATE);
  temp.setMonth(temp.getMonth() + months);

  if (temp > now) {
    months--;
    temp.setMonth(temp.getMonth() - 1);
  }

  const displayYears = Math.floor(months / 12);
  const displayMonths = months % 12;

  const diffAfterMonths = now - temp;
  const days = Math.floor(diffAfterMonths / (1000 * 60 * 60 * 24));
  const hours = Math.floor((totalSeconds / 3600) % 24);
  const minutes = Math.floor((totalSeconds / 60) % 60);
  const seconds = totalSeconds % 60;

  $("#years").textContent = displayYears;
  $("#months").textContent = displayMonths;
  $("#days").textContent = days;
  $("#hours").textContent = hours;
  $("#minutes").textContent = minutes;
  $("#seconds").textContent = seconds;
}

function crearGaleria() {
  const recuerdos = window.RECUERDOS || [];
  gallery.innerHTML = "";

  recuerdos.forEach((recuerdo) => {
    const button = document.createElement("button");
    button.className = "memory-card reveal";
    button.type = "button";
    button.innerHTML = `
      <img src="${recuerdo.file}" alt="${recuerdo.caption}">
      <span class="memory-caption">${recuerdo.caption} 💜</span>
    `;

    button.addEventListener("click", () => {
      modalImg.src = recuerdo.file;
      modalCaption.textContent = recuerdo.caption + " 💜";
      modal.classList.add("show");
      modal.setAttribute("aria-hidden", "false");
    });

    gallery.appendChild(button);
  });
}

modalClose.addEventListener("click", cerrarModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) cerrarModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cerrarModal();
});

function cerrarModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

musicBtn.addEventListener("click", async () => {
  try {
    if (music.paused) {
      await music.play();
      detenerMelodiaSuave();
      musicBtn.classList.add("playing");
      vinyl.classList.add("play");
      musicBtn.innerHTML = "<span>♫</span> Sonando";
      mostrarToast("Música activada 💜");
    } else {
      music.pause();
      musicBtn.classList.remove("playing");
      vinyl.classList.remove("play");
      musicBtn.innerHTML = "<span>♫</span> Música";
      mostrarToast("Música pausada");
    }
  } catch (error) {
    mostrarToast("No hay musica.mp3. Usa la melodía romántica o elige tu canción 🎵");
  }
});

localMusicInput.addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  music.src = url;
  try {
    await music.play();
    detenerMelodiaSuave();
    musicBtn.classList.add("playing");
    vinyl.classList.add("play");
    musicBtn.innerHTML = "<span>♫</span> Sonando";
    mostrarToast("Tu canción está sonando 💜");
  } catch (error) {
    mostrarToast("Presiona Música para reproducir tu MP3");
  }
});

surpriseBtn.addEventListener("click", () => {
  lluviaDeCorazones(50);
  mostrarToast("Xiomara, José te ama con todo su corazón 💜");
});

function crearCorazon() {
  const heart = document.createElement("span");
  const simbolos = ["💜", "💗", "💕", "💖", "✨", "🌷", "🎀"];
  heart.className = "float-heart";
  heart.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (3.4 + Math.random() * 2.4) + "s";
  heart.style.fontSize = (16 + Math.random() * 24) + "px";
  heartsLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 6200);
}

function lluviaDeCorazones(cantidad = 20) {
  for (let i = 0; i < cantidad; i++) {
    setTimeout(crearCorazon, i * 65);
  }
}

function lanzarCorazonesAutomaticos() {
  setInterval(() => crearCorazon(), 1400);
}

let typingTimer;

function escribirCarta() {
  clearTimeout(typingTimer);
  letterText.textContent = "";
  letterText.classList.remove("done");

  let i = 0;
  const velocidad = 14;

  function escribir() {
    if (i < CARTA.length) {
      letterText.textContent += CARTA.charAt(i);
      i++;
      letterText.scrollTop = letterText.scrollHeight;
      typingTimer = setTimeout(escribir, velocidad);
    } else {
      letterText.classList.add("done");
    }
  }

  escribir();
}

writeAgainBtn.addEventListener("click", () => {
  escribirCarta();
  lluviaDeCorazones(18);
});

instantLetterBtn.addEventListener("click", () => {
  clearTimeout(typingTimer);
  letterText.textContent = CARTA;
  letterText.classList.add("done");
  letterText.scrollTop = 0;
  lluviaDeCorazones(12);
});

function mostrarToast(texto) {
  toast.textContent = texto;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2900);
}

function iniciarReveals() {
  const revealElements = document.querySelectorAll(".counter-section, .love-reasons, .gallery-section, .timeline-section, .letter-section, .promises-section, .music-section, .reveal");

  revealElements.forEach(el => el.classList.add("reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => observer.observe(el));
}


const scrollProgress = $("#scrollProgress");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = progress + "%";
});

document.querySelectorAll(".secret-card").forEach((card) => {
  card.addEventListener("click", () => {
    const message = card.dataset.message;
    card.classList.toggle("open");
    card.innerHTML = card.classList.contains("open")
      ? `<span>💌</span><p>${message}</p>`
      : `<span>${card.querySelector("span")?.textContent || "💜"}</span><strong>Mensaje</strong><small>Tócame</small>`;
    lluviaDeCorazones(10);
  });
});

// Melodía suave generada por el navegador. No es una canción comercial.
let audioCtx = null;
let melodyTimer = null;
let melodyPlaying = false;
let noteIndex = 0;

const melodyNotes = [
  392, 440, 523.25, 587.33, 523.25, 440,
  349.23, 392, 440, 523.25, 659.25, 587.33,
  523.25, 440, 392, 349.23
];

function playTone(freq, duration = 0.42) {
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.09, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

async function iniciarMelodiaSuave() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  if (audioCtx.state === "suspended") {
    await audioCtx.resume();
  }

  music.pause();
  musicBtn.classList.remove("playing");
  musicBtn.innerHTML = "<span>♫</span> Música";

  melodyPlaying = true;
  vinyl.classList.add("play");
  softMelodyBtn.textContent = "Pausar melodía ✨";

  melodyTimer = setInterval(() => {
    playTone(melodyNotes[noteIndex % melodyNotes.length]);
    noteIndex++;
  }, 520);

  mostrarToast("Melodía romántica activada 💜");
}

function detenerMelodiaSuave() {
  melodyPlaying = false;
  if (melodyTimer) clearInterval(melodyTimer);
  melodyTimer = null;
  softMelodyBtn.textContent = "Tocar melodía romántica ✨";
  vinyl.classList.remove("play");
}

softMelodyBtn.addEventListener("click", async () => {
  if (melodyPlaying) {
    detenerMelodiaSuave();
    mostrarToast("Melodía pausada");
  } else {
    await iniciarMelodiaSuave();
  }
});
