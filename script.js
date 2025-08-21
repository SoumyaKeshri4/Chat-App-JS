const chatBox = document.getElementById("chat-box");
const messageInput = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");

// Load messages from localStorage
window.onload = () => {
  const savedMessages = JSON.parse(localStorage.getItem("messages")) || [];
  savedMessages.forEach(msg => addMessage(msg.text, msg.type, false));
};

// Function to add message
function addMessage(text, type, save = true) {
  const message = document.createElement("div");
  message.classList.add("message", type);
  message.textContent = text;
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight; // Auto scroll

  if (save) {
    saveMessage(text, type);
  }
}

// Save message to localStorage
function saveMessage(text, type) {
  let messages = JSON.parse(localStorage.getItem("messages")) || [];
  messages.push({ text, type });
  localStorage.setItem("messages", JSON.stringify(messages));
}

// Event listener for Send button
sendBtn.addEventListener("click", () => {
  const text = messageInput.value.trim();
  if (text !== "") {
    addMessage(text, "sent");
    messageInput.value = "";

    // Fake reply from "Other"
    setTimeout(() => {
      addMessage("Got it! 👍", "received");
    }, 1000);
  }
});

// Allow Enter key to send
messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendBtn.click();
  }
});
