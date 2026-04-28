// ========== LOGIN PAGE ==========
// When user clicks Login, we check email and password.

var loginLink = document.querySelector('.box a[href="private vault.html"]');
if (loginLink) {
  loginLink.addEventListener("click", function (e) {
    e.preventDefault(); // stop the link from going to the page

    // Get what user typed
    var inputs = document.querySelectorAll(".box input");
    var email = inputs[0].value.trim();
    var password = inputs[1].value;

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    // Get all saved users from browser
    var usersText = localStorage.getItem("noteShareUsers");
    if (!usersText) usersText = "[]";
    var users = JSON.parse(usersText);

    // Look for a user with same email and password
    var found = null;
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === email && users[i].password === password) {
        found = users[i];
        break;
      }
    }

    if (found) {
      localStorage.setItem("currentUser", found.name);
      window.location.href = "private vault.html";
    } else {
      alert("Invalid email or password. Try again or register first.");
    }
  });
}
