// ========== UPLOAD PAGE (Publish to Public) ==========
// User picks a file, title, category. We save it to public vault.

function publishNote() {
  var fileInput = document.getElementById("noteFile");
  var titleInput = document.getElementById("noteTitle");
  var categoryInput = document.getElementById("noteCategory");
  var btn = document.getElementById("uploadBtn");

  var file = fileInput.files[0];
  var title = titleInput.value.trim();
  var category = categoryInput.value;

  if (!file) {
    alert("Please select a file first!");
    return;
  }
  if (!title) {
    alert("Please enter a title!");
    return;
  }
  if (!category) {
    alert("Please select a category!");
    return;
  }
  if (file.size > 1500000) {
    alert(
      "File too big! Keep it under 1.5MB. LocalStorage cannot handle large files.",
    );
    return;
  }

  btn.disabled = true;
  btn.innerText = "Uploading...";

  var reader = new FileReader();
  reader.onerror = function () {
    alert("Error reading file");
    btn.disabled = false;
    btn.innerText = "Publish to Public";
  };
  reader.onload = function (e) {
    try {
      var vaultText = localStorage.getItem("publicVaultFiles");
      if (!vaultText) vaultText = "[]";
      var vault = JSON.parse(vaultText);
      var currentUser = localStorage.getItem("currentUser") || "Guest User";

      var extension = file.name.split(".").pop().toLowerCase();
      var icon = "📁";
      if (extension === "pdf") icon = "📄";
      else if (
        extension === "jpg" ||
        extension === "png" ||
        extension === "jpeg"
      )
        icon = "🖼️";
      else if (extension === "docx") icon = "📘";

      vault.push({
        title: title,
        category: category,
        emoji: icon,
        data: e.target.result,
        owner: currentUser,
        date: new Date().toLocaleDateString(),
      });
      localStorage.setItem("publicVaultFiles", JSON.stringify(vault));
      alert("Upload Successful!");
      window.location.href = "public vault.html";
    } catch (err) {
      alert("Storage full! Delete some old notes in the Public Vault first.");
      btn.disabled = false;
      btn.innerText = "Publish to Public";
    }
  };
  reader.readAsDataURL(file);
}
