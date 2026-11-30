const noteInput = document.getElementById("note");
const saveButton = document.getElementById("save");
const notesList = document.getElementById("notes");
const statusText = document.getElementById("status");
const message = document.getElementById("message");
const installButton = document.getElementById("install");

let notes;
try {
  notes = JSON.parse(localStorage.getItem("offlineNotes") || "[]");
  if (!Array.isArray(notes)) notes = [];
} catch {
  notes = [];
}

function displayNotes() {
  notesList.replaceChildren();
  notes.forEach((note, index) => {
    const item = document.createElement("li");
    item.textContent = `${index + 1}. ${note}`;
    notesList.appendChild(item);
  });
}

saveButton.addEventListener("click", () => {
  const note = noteInput.value.trim();
  if (!note) {
    message.textContent = "Please enter a note first.";
    return;
  }
  notes.push(note);
  localStorage.setItem("offlineNotes", JSON.stringify(notes));
  noteInput.value = "";
  message.textContent = "Note saved successfully!";
  displayNotes();
});

function updateConnectionStatus() {
  statusText.textContent = navigator.onLine ? "You are online" : "You are offline";
}
window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);
updateConnectionStatus();
displayNotes();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js")
    .catch(error => console.error("Service worker failed:", error));
}

let installPrompt;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  await installPrompt.prompt();
  installPrompt = null;
  installButton.hidden = true;
});
