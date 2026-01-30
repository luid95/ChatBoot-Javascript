const responses = {
  hola: "¡Hola! ¿Cómo estás?",
  adiós: "¡Adiós! Que tengas un buen día.",
  "cómo estás": "Estoy bien, gracias por preguntar.",
  "qué puedes hacer": "Puedo responder a tus preguntas básicas.",
};

const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatMessages = document.getElementById("chat-messages");

// Función para enviar mensaje
function sendMessage() {
  const message = userInput.value.toLowerCase().trim();
  if (message === "") return;

  addMessage(message, "user");
  generateBotResponse(message);

  userInput.value = "";
}

// Función para agregar mensajes al chat
function addMessage(text, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", sender);
  messageDiv.textContent = text;
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Función para generar respuesta del bot
function generateBotResponse(message) {
  const response = responses[message] || "Lo siento, no entiendo esa pregunta.";
  setTimeout(() => {
    addMessage(response, "bot");
  }, 500);
}

// Evento botón
sendBtn.addEventListener("click", sendMessage);

// Evento Enter
userInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});
