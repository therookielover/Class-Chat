function sendMessage() {
  let input = document.getElementById("message");
  let chat = document.getElementById("chat");

  let msg = document.createElement("p");
  msg.textContent = input.value;

  chat.appendChild(msg);

  input.value = "";
}
