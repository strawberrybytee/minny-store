document.addEventListener("DOMContentLoaded", () => {
  console.log("Minny Store is ready ♡");

  const year = new Date().getFullYear();
  const footer = document.querySelector(".footer > span");

  if (footer) {
    footer.textContent =
      `© ${year} minny store. all rights reserved.`;
  }
});
