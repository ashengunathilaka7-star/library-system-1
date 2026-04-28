// ========== REGISTER PAGE ==========
// When user clicks Create Vault, we save the new user and go to Login.

var btnLink = document.querySelector(".box a[href='login.html']");
if (btnLink) {
  btnLink.addEventListener("click", function (e) {
    var inputs = document.querySelectorAll(".box input");
    if (inputs.length < 4) return;

    var name = inputs[0].value.trim();
    var email = inputs[1].value.trim();
    var password = inputs[2].value;
    var confirmPassword = inputs[3].value;

    // Check all fields are filled
    if (!name || !email || !password || !confirmPassword) {
      e.preventDefault();
      alert("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      e.preventDefault();
      alert("Passwords do not match.");
      return;
    }

    if (password.length < 4) {
      e.preventDefault();
      alert("Password should be at least 4 characters.");
      return;
    }

    // Get saved users
    var usersText = localStorage.getItem("noteShareUsers");
    if (!usersText) usersText = "[]";
    var users = JSON.parse(usersText);

    // Check if this email is already used
    var exists = false;
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === email) {
        exists = true;
        break;
      }
    }
    if (exists) {
      e.preventDefault();
      alert("This email is already registered. Please login.");
      return;
    }

    e.preventDefault();
    users.push({ name: name, email: email, password: password });
    localStorage.setItem("noteShareUsers", JSON.stringify(users));
    alert("Account created! You can now login.");
    window.location.href = "login.html";
  });
}
