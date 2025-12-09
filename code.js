

let display = document.getElementById("display-screen");
function Reset() {
  display.value = "";
}
function Cut() {
  display.value = display.value.slice(0, -1);
}
function Calculation(v) {
  display.value += v;
}
function Answer() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}
