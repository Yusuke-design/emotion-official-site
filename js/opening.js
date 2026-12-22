document.addEventListener("DOMContentLoaded", () => {

  const opening = document.getElementById("opening");
  const status = document.getElementById("openingStatus");
  const message = document.getElementById("openingMessage");
  const progress = document.getElementById("loadingProgress");
  const logo = document.getElementById("openingLogo");

  if (!opening) return;

  const steps = [
    {
      text: "INITIALIZING SYSTEM...",
      progress: 25
    },
    {
      text: "LOADING EMOTION DATA...",
      progress: 50
    },
    {
      text: "CONNECTING TO NETWORK...",
      progress: 75
    },
    {
      text: "ACCESS GRANTED",
      progress: 100
    }
  ];

  let index = 0;

  function nextStep() {

    if (index >= steps.length) {

      message.textContent = "WELCOME TO EMOTiON";

      logo.style.animation = "glitch 0.1s infinite";

setTimeout(() => {
  opening.classList.add("digital-shutdown");

  setTimeout(() => {
    opening.classList.add("hide");
  }, 800);

}, 300);
      return;
    }

    status.textContent = steps[index].text;
    progress.style.width = steps[index].progress + "%";

    index++;

    setTimeout(nextStep, 700);
  }

  nextStep();

});
