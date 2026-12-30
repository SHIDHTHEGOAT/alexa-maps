const searchForm = document.querySelector("#searchForm");
const destinationInput = document.querySelector("#destination");
const destinationText = document.querySelector("#destinationText");
const startButton = document.querySelector("#startButton");
const arrivalTime = document.querySelector("#arrivalTime");

function formatArrival(minutesFromNow) {
  const now = new Date();
  now.setMinutes(now.getMinutes() + minutesFromNow);
  return now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

arrivalTime.textContent = formatArrival(18);

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = destinationInput.value.trim();
  if (!value) {
    destinationInput.focus();
    return;
  }
  destinationText.textContent = value;
  startButton.animate(
    [{ transform: "scale(.985)" }, { transform: "scale(1)" }],
    { duration: 220, easing: "ease-out" }
  );
});

startButton.addEventListener("click", () => {
  const active = startButton.classList.toggle("active");
  startButton.querySelector("span").textContent = active ? "Navigation started" : "Start driving";
});
