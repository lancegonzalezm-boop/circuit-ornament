const nodes = [
  { x: 34.2, y: 26.7, size: 8.7,  title: "Node 1", text: "Note 1" },
  { x: 75.2, y: 27.7, size: 6.2,  title: "Node 2", text: "Note 2" },
  { x: 79.4, y: 35.2, size: 5.9,  title: "Node 3", text: "Note 3" },
  { x: 66.7, y: 41.7, size: 11.3, title: "Node 4", text: "Note 4" },
  { x: 49.9, y: 50.6, size: 18.8, title: "Node 5", text: "Note 5" },
  { x: 79.9, y: 54.9, size: 11.1, title: "Node 6", text: "Note 6" },
  { x: 37.7, y: 64.2, size: 10.3, title: "Node 7", text: "Note 7" },
  { x: 68.6, y: 67.3, size: 8.7,  title: "Node 8", text: "Note 8" },
  { x: 25.3, y: 71.3, size: 8.7,  title: "Node 9", text: "Note 9" },
];

const ornament = document.getElementById("ornament");
const note = document.getElementById("note");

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
    note.showModal();
  });

  ornament.append(button);
} 