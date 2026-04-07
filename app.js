const form = document.getElementById("form");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (name === "") {
    alert("Name required");
    return;
  }

  if (!email.includes("@")) {
    alert("Invalid email");
    return;
  }

  alert("Form submitted successfully");
}); 