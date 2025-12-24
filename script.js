window.addEventListener("load", () => {
  const splash = document.getElementById("splash");
  const main = document.getElementById("main-content");

  // Show splash for 3 seconds
  setTimeout(() => {
    splash.style.opacity = "0";
    setTimeout(() => {
      splash.style.display = "none";
      main.classList.remove("hidden");
      document.body.style.overflow = "auto";
    }, 1000);
  }, 3000);
});
