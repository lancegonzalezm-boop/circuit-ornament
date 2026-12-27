const nodes = [
  { x: 34.2, y: 26.7, size: 8.7,  title: "Macropad", text: "A mini keyboard with a custom circuit board." },
  { x: 75.2, y: 27.7, size: 6.2,  title: "Pencil Clip", text: "A tiny 3D printed clip with flexible jaws that snap on." },
  { x: 79.4, y: 35.2, size: 5.9,  title: "NFC Card", text: "A business card that is also a circuit board." },
  { x: 66.7, y: 41.7, size: 11.3, title: "VEX Robot", text: "I'm the lead CAD designer for my robotics team's robot." },
  { x: 49.9, y: 50.6, size: 18.8, title: "Electronic Drum Kit", text: "My biggest project: a full-size 3D printed kit that only plays through headphones. Still in the works." },
  { x: 79.9, y: 54.9, size: 11.1, title: "VEX Scout", text: "An app my team uses to scout other robots at competitions." },
  { x: 37.7, y: 64.2, size: 10.3, title: "STEM Atlas", text: "A website that helps students find scholarships." },
  { x: 68.6, y: 67.3, size: 8.7,  title: "Pi Tablet", text: "A Raspberry Pi tablet with a 3D printed case and a magnetic keyboard." },
  { x: 25.3, y: 71.3, size: 8.7,  title: "Mousetrap Car", text: "A car powered by a mousetrap. The goal is to cross the whole gym." },
];

const ornament = document.getElementById("ornament");
const note = document.getElementById("note");

function updateCount() {
  const found = document.querySelectorAll(".found").length;
  const count = document.getElementById("count");

   if (found === nodes.length) {
    count.textContent = "All 9 found. The circuit is complete!";
  } else {
    count.textContent = found + " of 9 found";
  }
}

for (const node of nodes) {
  const button = document.createElement("button");
  button.className = "node";
  button.style.left = node.x + "%";
  button.style.top = node.y + "%";
  button.style.width = node.size + "%";
  button.setAttribute("aria-label", node.title);

  button.addEventListener("click", () => {
    document.getElementById("note-title").textContent = node.title;
    document.getElementById("note-text").textContent = node.text;
    button.classList.add("found");
    updateCount();
    note.showModal();
  });

  ornament.append(button);
} 