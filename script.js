// array containing images/gifs/videos
const images = [
  "media/door1.png",
  "media/door2.gif",
  "media/door3.jpg",
  "media/door4.jpg",
  "media/door5.jpg",
  "media/door6.jpg",
  "media/door7.jpg",
  "media/door8.jpg",
  "media/door9.jpg",
  "media/door10.jpg",
  "media/door11.jpg",
  "media/door12.jpg",
  "media/door13.jpg",
  "media/door14.jpg",
  "media/door15.jpg",
  "media/door16.jpg",
  "media/door17.jpg",
  "media/door18.jpg",
  "media/door19.jpg",
  "media/door20.jpg",
  "media/door21.jpg",
  "media/door22.png",
  "media/door23.jpg",
  "media/door24.png",
];

const calendar = document.getElementById("calendar");

// Loop that builds the calendar
for (let i = 1; i <= 24; i++) {
  const frame = document.createElement("div");
  frame.className = "doorframe";
  frame.style.backgroundImage = `url("${images[i - 1]}")`;

  const door = document.createElement("door");
  door.className = "door";
  door.textContent = i;
  door.addEventListener("click", () => door.classList.toggle("open")); //Event listener that triggers a door to open/close when you press it

  frame.append(door);
  calendar.append(frame);
}
