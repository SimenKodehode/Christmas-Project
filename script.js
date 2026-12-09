// array containing images/gifs/videos
const images = ["media/door1.jpg", "media/door2.gif"];

const calendar = document.getElementById("calendar");

for (let i = 1; i <= 24; i++) {
  const frame = document.createElement("div");
  frame.className = "doorframe";
  frame.style.backgroundImage = `url("${images[i - 1]}")`;

  const door = document.createElement("door");
  door.className = "door";
  door.textContent = i;
  door.addEventListener("click", () => door.classList.toggle("open"));

  frame.append(door);
  calendar.append(frame);
}
