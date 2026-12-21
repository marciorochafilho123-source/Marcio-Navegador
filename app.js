function go() {
  const input = document.getElementById("url");
  const browser = document.getElementById("browser");

  let value = input.value.trim();

  if (!value) return;

  let address;

  if (/^https?:\/\//i.test(value)) {
    address = value;
  } else if (/^[^\s]+\.[^\s]+$/.test(value)) {
    address = "https://" + value;
  } else {
    address = "https://www.google.com/search?q=" +
      encodeURIComponent(value);
  }

  browser.src = address;
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("url");

  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      go();
    }
  });
});
