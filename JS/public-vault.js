// ========== PUBLIC VAULT PAGE ==========
// Shows all public notes. User can delete their own notes.

var currentUser = localStorage.getItem("currentUser") || "Guest User";

// Load and show all public notes
function loadVault() {
  var container = document.getElementById("vaultGrid");
  var vaultText = localStorage.getItem("publicVaultFiles");
  if (!vaultText) vaultText = "[]";
  var vault = JSON.parse(vaultText);

  if (vault.length === 0) {
    container.innerHTML =
      '<p class="empty-msg">No notes found. Be the first to upload!</p>';
    return;
  }

  var html = "";
  for (var i = 0; i < vault.length; i++) {
    var note = vault[i];
    var ownerBtns = "";
    if (note.owner === currentUser) {
      ownerBtns =
        '<div class="owner-actions"><button class="del-btn" onclick="deleteNote(' +
        i +
        ')">Delete</button></div>';
    }
    html =
      html +
      '<div class="note-card">' +
      '<div class="note-icon">' +
      note.emoji +
      "</div>" +
      '<div class="note-info">' +
      '<div class="note-title">' +
      note.title +
      "</div>" +
      '<div class="note-meta">Category: ' +
      note.category +
      " <br> By: " +
      note.owner +
      "</div>" +
      ownerBtns +
      "</div>" +
      '<a href="' +
      note.data +
      '" target="_blank" class="view-btn">View Note</a>' +
      "</div>";
  }
  container.innerHTML = html;
}

// Remove one note from the list
function deleteNote(index) {
  if (confirm("Delete this note?")) {
    var vaultText = localStorage.getItem("publicVaultFiles");
    if (!vaultText) vaultText = "[]";
    var vault = JSON.parse(vaultText);
    vault.splice(index, 1);
    localStorage.setItem("publicVaultFiles", JSON.stringify(vault));
    loadVault();
  }
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "home.html";
}

// When page loads, show the vault
window.onload = loadVault;
