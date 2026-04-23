function generatePassword() {
  let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
  let password = "";

  for (let i = 0; i < 10; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  document.getElementById("password").value = password;
  document.getElementById("savedMsg").innerText = "";
}

function togglePassword() {
  let input = document.getElementById("password");
  input.type = input.type === "password" ? "text" : "password";
}

function clearPassword() {
  document.getElementById("password").value = "";
  document.getElementById("savedMsg").innerText = "Clear";
}

function savePassword() {
  let password = document.getElementById("password").value;

  if (password === "") {
    alert("Generate password ");
    return;
  }

  localStorage.setItem("savedPassword", password);
  document.getElementById("savedMsg").innerText = "Password Save   ";
}