// ========== PRIVATE VAULT PAGE (Your Personal Notes) ==========
// User can upload, rename, delete private files.

// Get the list of private files from browser
function getVault() {
  var text = localStorage.getItem("vaultFiles");
  if (!text) text = "[]";
  return JSON.parse(text);
}

// Save the list back to browser
function saveVault(vault) {
  localStorage.setItem("vaultFiles", JSON.stringify(vault));
}

// Show the logged-in user's name
function setUserName() {
  var name = localStorage.getItem("currentUser") || "Student";
  var el = document.getElementById("userName");
  if (el) el.textContent = name;
}

// Draw all note cards on the page
function renderVault() {
  var vault = getVault();
  var container = document.getElementById("vault");
  var emptyState = document.getElementById("emptyState");
  container.innerHTML = "";

  if (emptyState) {
    if (vault.length === 0) {
      emptyState.style.display = "block";
    } else {
      emptyState.style.display = "none";
    }
  }

  for (var i = 0; i < vault.length; i++) {
    var file = vault[i];
    var card = document.createElement("div");
    card.className = "note-card";
    card.innerHTML =
      '<div class="note-icon"><a href="' +
      file.data +
      '" target="_blank">' +
      file.emoji +
      "</a></div>" +
      '<div class="note-info">' +
      '<h3 class="note-title">' +
      file.name +
      "</h3>" +
      '<p class="private-label">Private File</p>' +
      '<div class="file-actions">' +
      '<button onclick="renameFile(' +
      i +
      ')">✏ Rename</button>' +
      '<button onclick="deleteFile(' +
      i +
      ')">🗑 Delete</button>' +
      "</div></div>" +
      '<a href="' +
      file.data +
      '" target="_blank" class="view-btn">Open</a>';
    container.appendChild(card);
  }
}

// User clicked Upload: read the file and add it to the vault
function addNote() {
  var input = document.getElementById("fileInput");
  if (!input.files.length) {
    alert("Please select a file");
    return;
  }
  var file = input.files[0];
  var fileName = file.name;
  var ext = fileName.split(".").pop().toLowerCase();

  var emoji = "📁";
  if (ext === "pdf") emoji = "📄";
  else if (ext === "jpg" || ext === "png") emoji = "🖼";
  else if (ext === "docx") emoji = "📘";

  var reader = new FileReader();
  reader.onload = function (e) {
    var vault = getVault();
    vault.push({ name: fileName, emoji: emoji, data: e.target.result });
    saveVault(vault);
    renderVault();
  };
  reader.readAsDataURL(file);
  input.value = "";
}

function deleteFile(index) {
  if (confirm("Are you sure you want to delete this file?")) {
    var vault = getVault();
    vault.splice(index, 1);
    saveVault(vault);
    renderVault();
  }
}

function renameFile(index) {
  var vault = getVault();
  var newName = prompt("Enter new file name:", vault[index].name);
  if (newName && newName.trim() !== "") {
    vault[index].name = newName;
    saveVault(vault);
    renderVault();
  }
}

function logout() {
  if (confirm("Do you want to logout?")) {
    window.location.href = "home.html";
  }
}

// When page loads, show user name and all notes
window.onload = function () {
  setUserName();
  renderVault();
};
