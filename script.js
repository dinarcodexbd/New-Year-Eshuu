/* HAPPY NEW YEAR ESHUU - corrected main script */
document.addEventListener("DOMContentLoaded", () => {
  // Welcome / fireworks intro
  const video = document.getElementById("fireworksVideo");
  const welcomeText = document.getElementById("welcomeText");
  const introControls = document.getElementById("introControls");
  const startIntro = document.getElementById("startIntro");
  const skipIntro = document.getElementById("skipIntro");
  const replayIntro = document.getElementById("replayIntro");
  const scrollHint = document.getElementById("scrollHint");
  let introFinished = false;

  function showWelcomeText() {
    if (introFinished) return;
    introFinished = true;
    if (video) video.pause();
    if (welcomeText) welcomeText.classList.add("show");
    if (introControls) introControls.style.display = "none";
    if (skipIntro) skipIntro.hidden = true;
    if (replayIntro) replayIntro.hidden = false;
    window.setTimeout(() => scrollHint?.classList.add("show"), 1800);
  }

  async function playIntro() {
    if (!video) return showWelcomeText();
    introFinished = false;
    welcomeText?.classList.remove("show");
    scrollHint?.classList.remove("show");
    if (introControls) introControls.style.display = "none";
    if (replayIntro) replayIntro.hidden = true;
    if (skipIntro) skipIntro.hidden = false;
    try {
      video.pause();
      video.currentTime = 0;
      video.muted = false;
      video.volume = 1;
      await video.play();
    } catch (error) {
      console.error("Fireworks video playback failed:", error);
      if (introControls) introControls.style.display = "flex";
      if (startIntro) startIntro.textContent = "Tap to try again";
    }
  }

  if (video) {
    video.addEventListener("ended", showWelcomeText);
    video.addEventListener("error", () => {
      console.error("Fireworks video could not be loaded:", video.currentSrc);
      if (introControls) introControls.style.display = "flex";
      if (startIntro) startIntro.textContent = "Video could not load";
    });
    video.pause();
    video.controls = false;
  }
  startIntro?.addEventListener("click", playIntro);
  skipIntro?.addEventListener("click", () => {
    video?.pause();
    showWelcomeText();
  });
  replayIntro?.addEventListener("click", playIntro);
  if (introControls) introControls.style.display = "flex";
  if (skipIntro) skipIntro.hidden = true;
  if (replayIntro) replayIntro.hidden = true;

  // Three-song player
  const songItems = document.querySelectorAll(".song-item");
  const songPlayer = document.getElementById("mySong");
  const currentSongTitle = document.getElementById("currentSongTitle");
  const currentSongArtist = document.getElementById("currentSongArtist");
  const playerDisc = document.getElementById("playerDisc");

  if (songPlayer) {
    songItems.forEach((item) => item.addEventListener("click", () => {
      if (!item.dataset.song) return;
      songPlayer.pause();
      songPlayer.currentTime = 0;
      songItems.forEach((song) => {
        song.classList.remove("selected");
        const indicator = song.querySelector(".select-indicator");
        if (indicator) indicator.textContent = "SELECT SONG";
      });
      item.classList.add("selected");
      const indicator = item.querySelector(".select-indicator");
      if (indicator) indicator.textContent = "NOW SELECTED";
      if (currentSongTitle) currentSongTitle.textContent = item.dataset.title || "Selected song";
      if (currentSongArtist) currentSongArtist.textContent = item.dataset.artist || "";
      songPlayer.src = item.dataset.song;
      songPlayer.load();
      playerDisc?.classList.remove("playing");
    }));
    songPlayer.addEventListener("play", () => playerDisc?.classList.add("playing"));
    ["pause", "ended"].forEach((name) => songPlayer.addEventListener(name, () => playerDisc?.classList.remove("playing")));
  }

  // Final voice message
  const voiceMessage = document.getElementById("voiceMessage");
  const voicePlayButton = document.getElementById("voicePlayButton");
  const voicePlayLabel = document.getElementById("voicePlayLabel");
  const voiceStatus = document.getElementById("voiceStatus");

  if (voiceMessage && voicePlayButton && voicePlayLabel) {
    function updateVoiceState(playing) {
      voicePlayButton.classList.toggle("is-playing", playing);
      voicePlayButton.setAttribute("aria-label", playing ? "Pause voice message" : "Play voice message");
      const symbol = voicePlayButton.querySelector(".voice-play-symbol");
      if (symbol) symbol.textContent = playing ? "Ⅱ" : "▶";
      voicePlayLabel.textContent = playing ? "Pause voice message" : "Play voice message";
      if (voiceStatus) voiceStatus.textContent = playing ? "Now playing your voice message." : "Your voice message is ready.";
    }

    voicePlayButton.addEventListener("click", async () => {
      if (voiceMessage.paused) {
        try {
          if (voiceMessage.networkState === HTMLMediaElement.NETWORK_EMPTY) voiceMessage.load();
          await voiceMessage.play();
        } catch (error) {
          console.error("Voice message playback failed:", error);
          if (voiceStatus) voiceStatus.textContent = "Audio could not play. Check the file and try again.";
        }
      } else {
        voiceMessage.pause();
      }
    });
    voiceMessage.addEventListener("play", () => updateVoiceState(true));
    voiceMessage.addEventListener("pause", () => updateVoiceState(false));
    voiceMessage.addEventListener("ended", () => updateVoiceState(false));
    voiceMessage.addEventListener("error", () => {
      console.error("Voice audio source error:", voiceMessage.currentSrc);
      if (voiceStatus) voiceStatus.textContent = "Audio file could not be loaded. Please check the audio file path.";
    });
    updateVoiceState(false);
  }

  document.querySelectorAll("audio").forEach((audio) => audio.addEventListener("error", () => {
    console.warn("Audio file could not be loaded:", audio.currentSrc);
  }));
});
