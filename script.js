// === DATA PENTING: Ganti isi di sini ===
const characterImage = "images/karakter.png"; // Ganti dengan path gambar karakter kamu

const messages = [
  {
    title: "Kamu, Kecantikan yang Tumbuh dari Atma",
    text: "Kecantikanmu bukan sekadar hadir di wajahmu, melainkan hidup menjelma dalam laku, tutur, dan caramu mencintai dunia diam-diam. Wajahmu adalah puisi tanpa bait; matamu seperti fajar yang tenang namun penuh makna, dan senyummu tak hanya menggugurkan lelah, ia menumbuhkan harap. Dalam dirimu, aku melihat rumah yang dibangun dari ketulusan, sabar, dan lembutnya semesta. Engkau adalah perwujudan kasih tanpa menginginkan imbal, kehadiranmu adalah rahmat yang tak pernah aku minta, tapi selalu aku syukuri. Terima kasih telah menjadi sebenar-benarnya indah. Engkau adalah peristiwa suci yang dititipkan Tuhan ke bumi dalam wujud perempuan.",
    imageSrc: "images/foto-senyum.jpg",
  },
  {
    title: "Perayaan Kecil di Wajahmu",
    text: "Senyummu adalah jeda yang selalu kutunggu di tengah hiruk kehidupan. Ia tidak hanya memperbaiki hariku—ia menyelamatkan, menghidupkan kembali bagian dari diriku yang nyaris padam. Di balik lekuk kecil di sudut bibirmu, ada semesta yang tenang, tempat aku pulang tanpa harus dijemput. Dan tiap kali kau tersenyum, dunia seperti menghela napas lega, seakan ikut merayakan keberadaanmu. Aku mencintai senyummu bukan karena bentuknya, tapi karena cahaya yang lahir darinya, dan cara ia membungkus duniaku dengan damai.",
    imageSrc: "images/foto-dia.jpg",
  },
  {
    title: "Detik-Detik yang Terpatri dalam Nafas Waktu",
    text: "Bersamamu, waktu seakan melambat, memberi ruang bagi setiap detik untuk bernyanyi dalam kenangan. Setiap momen yang kita rajut bersama bukan sekadar hari biasa, melainkan lukisan jiwa yang mengukir kebahagiaan tanpa batas. Aku ingin menggenggam waktu ini selamanya, tak ingin satu pun melayang hilang tanpa makna di antara kita. Karena di hadirmu, segala sesuatu menjadi sakral dan abadi. ♥️",
    imageSrc: "images/foto-bersama.jpg",
  },
  {
    title: "Harapan yang Terajut dalam Setiap Nafas",
    text: "Kuimpikan kita berjalan bersama dalam waktu yang tak terhingga, di mana setiap langkah adalah janji yang terpatri di dalam hati. Aku akan menjaga cinta ini dengan segala ketulusan dan kesungguhan, membangun sebuah rumah yang penuh hangat, tempat kita menua bersama dalam pelukan waktu. Bersamamu, aku menemukan arti sejati dari sebuah harapan yang abadi, alpaquitay-ku.",
    imageSrc: "images/foto-harapan.jpg",
  },
  {
    title: "Sepenggal Kata dari Relung Jiwa",
    text: "Cinta kita bukan sekadar cerita, tapi nyanyian abadi yang meresap ke dalam tiap hela nafasku. Terima kasih telah menjadi cahaya yang menembus kegelapan hatiku, Aura. Aku mencintaimu dengan seluruh keberadaan dan keheningan jiwaku, melampaui kata dan waktu.",
    imageSrc: "images/foto-cinta.jpg",
  },
];

// === Logika Aplikasi (dengan sistem login dan animasi akhir) ===
document.addEventListener("DOMContentLoaded", () => {
  // Ambil semua elemen dari HTML
  const loginScreen = document.getElementById("login-screen");
  const nameInput = document.getElementById("name-input");
  const passwordInput = document.getElementById("password-input");
  const loginButton = document.getElementById("login-button");
  const errorMessage = document.getElementById("error-message");

  const startOverlay = document.getElementById("start-overlay");
  const startButton = document.getElementById("start-button");
  const music = document.getElementById("background-music");
  const lid = document.getElementById("lid");
  const character = document.getElementById("character");
  const messageDisplay = document.getElementById("message-display");
  const musicBoxContainer = document.getElementById("music-box-container");
  const dedicationScreen = document.getElementById("dedication-screen");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");

  character.innerHTML = `<img src="${characterImage}" alt="Karakter Lucu">`;

  let currentMessageIndex = 0;

  // Fungsi untuk menampilkan pesan gaya polaroid
  function showMessage(index) {
    const msg = messages[index];
    document.getElementById("message-image").src = msg.imageSrc;
    document.getElementById("message-title").innerText = msg.title;
    document.getElementById("message-text").innerText = msg.text;
  }

  // Fungsi utama untuk mulai animasi setelah login
  function startExperience() {
    startOverlay.style.opacity = "0";
    music.play();
    setInterval(createSparkle, 500);

    setTimeout(() => {
      startOverlay.style.display = "none";
      musicBoxContainer.classList.add("visible");
    }, 1000);

    setTimeout(() => {
      lid.classList.add("open");
      character.classList.add("playing");
      setTimeout(() => {
        musicBoxContainer.classList.add("shrunk");
        setTimeout(() => {
          messageDisplay.classList.add("visible");
          showMessage(currentMessageIndex);
        }, 500);
      }, 2000);
    }, 3000);
  }

  // Logika login
  loginButton.addEventListener("click", () => {
    const inputName = nameInput.value.trim();
    const inputPassword = passwordInput.value;

    if (inputName.toLowerCase() === "aura" && inputPassword === "03042025") {
      errorMessage.innerText = "";
      loginScreen.style.opacity = "0";
      setTimeout(() => {
        loginScreen.style.display = "none";
        startOverlay.style.display = "flex";
      }, 1000);
    } else {
      errorMessage.innerText = "Nama atau kata sandi salah, silakan coba lagi.";
      setTimeout(() => {
        errorMessage.innerText = "";
      }, 3000);
    }
  });

  // Tombol "Buka" di layar kedua
  startButton.addEventListener("click", startExperience);

  // Tombol navigasi polaroid
  nextBtn.addEventListener("click", () => {
    if (currentMessageIndex < messages.length - 1) {
      currentMessageIndex++;
      switchMessage();
    } else {
      messageDisplay.classList.remove("visible");
      musicBoxContainer.style.opacity = "0"; // Sembunyikan kotak musik
      setTimeout(() => {
        dedicationScreen.classList.add("visible");
      }, 1000);
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentMessageIndex > 0) {
      currentMessageIndex--;
      switchMessage();
    }
  });

  function switchMessage() {
    messageDisplay.classList.remove("visible");
    setTimeout(() => {
      showMessage(currentMessageIndex);
      messageDisplay.classList.add("visible");
    }, 600);
  }

  function createSparkle() {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    const size = Math.random() * 5 + 2;
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.left = `${Math.random() * 100}vw`;
    sparkle.style.animationDuration = `${Math.random() * 5 + 5}s`;
    sparkle.style.opacity = Math.random();
    document.getElementById("sparkle-canvas").appendChild(sparkle);
    setTimeout(() => {
      sparkle.remove();
    }, 10000);
  }
});
