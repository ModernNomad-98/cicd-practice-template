import { seatsLeft, statusLabel } from "./seats.js";

// Synthetic workshops. No real people, organisations or bookings.
const workshops = [
  { id: "A", name: "Workshop A (synthetic)", capacity: 12, booked: 11 },
  { id: "B", name: "Workshop B (synthetic)", capacity: 8, booked: 8 },
  { id: "C", name: "Workshop C (synthetic)", capacity: 20, booked: 5 },
];

// Test bookings are kept in this browser only. They stand in for "data" in Lab 5:
// changing or reverting the code does not remove them.
const KEY = "practice-test-bookings";
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
};
const write = (value) => localStorage.setItem(KEY, JSON.stringify(value));

function render() {
  const extra = read();
  const list = document.getElementById("workshops");
  list.replaceChildren();
  for (const w of workshops) {
    const mine = Number.isInteger(extra[w.id]) ? extra[w.id] : 0;
    const left = seatsLeft(w.capacity, w.booked + mine);
    const item = document.createElement("li");
    const name = document.createElement("strong");
    name.textContent = w.name;
    const label = document.createElement("span");
    label.textContent = ` — ${statusLabel(left)} `;
    label.dataset.label = w.id;
    const note = document.createElement("small");
    note.textContent = mine > 0 ? `(includes ${mine} test booking(s) saved in this browser) ` : "";
    const button = document.createElement("button");
    button.textContent = "Book one seat";
    button.disabled = left === 0;
    button.addEventListener("click", () => {
      write({ ...read(), [w.id]: mine + 1 });
      render();
    });
    item.append(name, label, note, button);
    list.append(item);
  }
}

document.getElementById("clear").addEventListener("click", () => {
  localStorage.removeItem(KEY);
  render();
});

fetch("revision.txt")
  .then((r) => (r.ok ? r.text() : Promise.reject(new Error("no revision file"))))
  .then((text) => {
    document.getElementById("revision").textContent = text.trim().slice(0, 7);
  })
  .catch(() => {
    document.getElementById("revision").textContent = "not built";
  });

render();
