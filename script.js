function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    document.getElementById("form-msg").innerText = "Please fill all fields.";
    return false;
  } else {
    document.getElementById("form-msg").innerText = "Message sent successfully!";
    return false; // prevent real submission for demo
  }
}