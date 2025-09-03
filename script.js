window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = "#111";
  } else {
    navbar.style.backgroundColor = getComputedStyle(document.documentElement).getPropertyValue('--main-color');
  }
});

document.getElementById("themeSelector").addEventListener("change", function () {
  const theme = this.value;
  switch (theme) {
    case "blue":
      document.documentElement.style.setProperty('--main-color', '#2980b9');
      document.documentElement.style.setProperty('--bg-gradient', 'linear-gradient(to right, #1e3c72, #2a5298)');
      break;
    case "green":
      document.documentElement.style.setProperty('--main-color', '#27ae60');
      document.documentElement.style.setProperty('--bg-gradient', 'linear-gradient(to right, #0f2027, #2c5364)');
      break;
    case "purple":
      document.documentElement.style.setProperty('--main-color', '#8e44ad');
      document.documentElement.style.setProperty('--bg-gradient', 'linear-gradient(to right, #42275a, #734b6d)');
      break;
    default:
      document.documentElement.style.setProperty('--main-color', '#ff5c5c');
      document.documentElement.style.setProperty('--bg-gradient', 'linear-gradient(to right, #1f1c2c, #928dab)');
  }
});