const form = document.getElementById("register-form");
const statusMsg = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const dept = document.getElementById("department").value;
  const terms = document.getElementById("terms").checked;

  const errors = [];

  if (name.length < 3) {
    errors.push("Name must be at least 3 characters.");
  }
  if (!email.includes("@") || !email.includes(".")) {
    errors.push("Enter a valid email address.");
  }
  if (dept === "") {
    errors.push("Choose a level or department.");
  }
  if (!terms) {
    errors.push("Please tick the terms box.");
  }

  if (errors.length > 0) {
    statusMsg.textContent = errors.join(" ");
    statusMsg.classList.add("error");
    statusMsg.classList.remove("success");
  } else {
    statusMsg.textContent = `Welcome, ${name}! Registration successful.`;
    statusMsg.classList.add("success");
    statusMsg.classList.remove("error");
    form.reset();
  }
});