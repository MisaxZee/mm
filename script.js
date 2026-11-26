
document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTS
  const starsContainer = document.getElementById("stars");
  const enterButton = document.getElementById("enterButton");
  const introSection = document.getElementById("intro");

  const welcomeScreen = document.getElementById("welcomeScreen");
  const welcomeButton = document.getElementById("welcomeButton");

  const backgroundMusic = document.getElementById("backgroundMusic");
  const musicToggle = document.getElementById("musicToggle");

  const surpriseButton = document.getElementById("surpriseButton");
  const surpriseMessage = document.getElementById("surpriseMessage");


  // CREATE STARS
  if (starsContainer) {
    for (let i = 0; i < 180; i++) {
      const star = document.createElement("div");
      star.classList.add("star");

      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 100 + "%";

      const size = 1 + Math.random() * 2;

      star.style.width = size + "px";
      star.style.height = size + "px";
      star.style.animationDuration = (2 + Math.random() * 4) + "s";
      star.style.animationDelay = Math.random() * 5 + "s";

      starsContainer.appendChild(star);
    }
  }


  // ENTER OUR UNIVERSE
  if (enterButton && introSection) {
    enterButton.addEventListener("click", () => {
      introSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  }


  // FADE-IN PANELS
  const panels = document.querySelectorAll(".glass-panel");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, { threshold: 0.01 });

    panels.forEach(panel => observer.observe(panel));
  } else {
    panels.forEach(panel => panel.classList.add("visible"));
  }


  // RELATIONSHIP COUNTER
  const relationshipStart = new Date(2026, 9, 17, 0, 0, 0);

  function updateCounter() {
    const now = new Date();
    const difference = Math.max(0, now - relationshipStart);

    const values = {
      days: Math.floor(difference / 86400000),
      hours: Math.floor((difference / 3600000) % 24),
      minutes: Math.floor((difference / 60000) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };

    Object.entries(values).forEach(([id, value]) => {
      const element = document.getElementById(id);

      if (element) {
        element.textContent = String(value).padStart(2, "0");
      }
    });
  }

  updateCounter();
  setInterval(updateCounter, 1000);


  // FINAL SURPRISE
  if (surpriseButton && surpriseMessage) {
    surpriseButton.addEventListener("click", () => {
      surpriseMessage.classList.add("show");
      surpriseButton.textContent = "a little piece of my heart ♡";
      surpriseButton.disabled = true;

      surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    });
  }


  // WELCOME BUTTON
  if (welcomeScreen && welcomeButton) {
    welcomeButton.addEventListener("click", () => {

      welcomeScreen.classList.add("hide");

      document.body.style.overflow = "auto";

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      // START MUSIC AFTER USER CLICK
      if (backgroundMusic) {
        backgroundMusic.play()
          .then(() => {
            if (musicToggle) musicToggle.textContent = "Ⅱ";
          })
          .catch(() => {
            if (musicToggle) musicToggle.textContent = "▶";
          });
      }

    });
  }


  // MUSIC PLAYER
  if (musicToggle && backgroundMusic) {

    musicToggle.addEventListener("click", async () => {
      try {
        if (backgroundMusic.paused) {
          await backgroundMusic.play();
          musicToggle.textContent = "Ⅱ";
        } else {
          backgroundMusic.pause();
          musicToggle.textContent = "▶";
        }
      } catch (error) {
        console.error("Music playback failed:", error);
        musicToggle.textContent = "▶";
        alert("Music couldn't play. Check your MP3 file.");
      }
    });

    backgroundMusic.addEventListener("ended", () => {
      musicToggle.textContent = "▶";
    });

  }


  // SAFE LOCAL STORAGE
  function getWebsiteData() {
    try {
      return JSON.parse(
        localStorage.getItem("chiluWebsiteData")
      ) || {};
    } catch (error) {
      console.error("Website data couldn't be read:", error);
      return {};
    }
  }


  // LOAD ADMIN CONTENT
  function loadAdminContent() {
    const data = getWebsiteData();

    // DAILY MESSAGES
    const messages = data.dailyMessages || [];
    const messageContainer = document.getElementById("adminMessages");

    if (messageContainer) {
      messageContainer.innerHTML = messages.map(item => `
        <div class="message-card">
          <p>${item.message}</p>
          <small>${item.date}</small>
        </div>
      `).join("");
    }


    // PHOTOS
    const photoContainer = document.getElementById("adminPhotos");

    if (photoContainer) {
      photoContainer.innerHTML = "";

      (data.photos || []).forEach(photo => {
        const img = document.createElement("img");
        img.src = photo.image;
        img.alt = photo.name || "Photo";
        img.style.maxWidth = "200px";
        photoContainer.appendChild(img);
      });
    }


    // VIDEOS
    const videoContainer = document.getElementById("adminVideos");

    if (videoContainer) {
      videoContainer.innerHTML = "";

      (data.videos || []).forEach(video => {
        const player = document.createElement("video");
        player.src = video.video;
        player.controls = true;
        player.style.maxWidth = "300px";
        videoContainer.appendChild(player);
      });
    }


    // LETTERS
    const letters = data.letters || [];
    const letterContainer = document.getElementById("adminLetters");

    if (letterContainer) {
      letterContainer.innerHTML = letters.map(item => `
        <div class="letter-card">
          <h3>${item.title}</h3>
          <p>${item.content}</p>
        </div>
      `).join("");
    }
  }

  loadAdminContent();


  // CHILU'S MESSAGE BOX
  const sendButton = document.getElementById("sendChiluMessage");

  if (sendButton) {
    sendButton.addEventListener("click", () => {

      const nameInput = document.getElementById("senderName");
      const messageInput = document.getElementById("chiluMessage");
      const status = document.getElementById("messageStatus");

      if (!nameInput || !messageInput || !status) {
        console.error("Message box elements are missing.");
        return;
      }

      const name = nameInput.value.trim();
      const message = messageInput.value.trim();

      if (!message) {
        status.textContent = "Write something first ♡";
        return;
      }

      const data = getWebsiteData();

      if (!Array.isArray(data.incomingMessages)) {
        data.incomingMessages = [];
      }

      data.incomingMessages.push({
        name: name || "Chilu",
        message: message,
        date: new Date().toLocaleString()
      });

      try {
        localStorage.setItem(
          "chiluWebsiteData",
          JSON.stringify(data)
        );

        nameInput.value = "";
        messageInput.value = "";

        status.textContent = "Your message has been sent ♡";

      } catch (error) {
        console.error("Message couldn't be saved:", error);
        status.textContent = "Message couldn't be saved. Please try again.";
      }

    });
  }


const missMeButton = document.getElementById("missMeButton");
const missMeLetter = document.getElementById("missMeLetter");

if (missMeButton && missMeLetter) {
  missMeButton.addEventListener("click", () => {
    missMeLetter.classList.toggle("show");
    missMeButton.textContent =
      missMeLetter.classList.contains("show")
        ? "close my letter ♡"
        : "open this little letter";
  });
}


});
