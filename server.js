// ====== SEARCH BAR FUNCTIONALITY ======
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const cards = document.querySelectorAll(".container .card");

  searchInput.addEventListener("input", () => {
    const filter = searchInput.value.toLowerCase();
    cards.forEach(card => {
      const title = card.querySelector(".card-title").textContent.toLowerCase();
      const desc = card.querySelector("p").textContent.toLowerCase();
      card.style.display = title.includes(filter) || desc.includes(filter) ? "block" : "none";
    });
  });

  // ====== ALPHA AI CHAT ======
  const chatBtn = document.getElementById("ai-chat-button");
  const chatContainer = document.getElementById("chat-container");
  const chatForm = document.getElementById("chat-form");
  const userInput = document.getElementById("user-input");
  const messages = document.getElementById("messages");

  // Toggle chat visibility
  chatBtn.addEventListener("click", () => {
    chatContainer.style.display = chatContainer.style.display === "flex" ? "none" : "flex";
    userInput.focus();
  });

  // Add message to chat window
  function addMessage(text, sender) {
    const div = document.createElement("div");
    div.textContent = text;
    div.style.margin = "8px 0";
    div.style.padding = "10px 14px";
    div.style.borderRadius = "15px";
    div.style.maxWidth = "80%";
    div.style.wordWrap = "break-word";
    div.style.whiteSpace = "pre-wrap";
    div.style.alignSelf = sender === "user" ? "flex-end" : "flex-start";
    if (sender === "user") {
      div.style.background = "#000";
      div.style.color = "#fff";
    } else {
      div.style.background = "#e0e0e0";
      div.style.color = "#000";
    }
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  // Call server proxy to get AI response
  async function getAIResponse(prompt) {
    try {
      const res = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "system", content: "You are Alpha AI, a helpful assistant that speaks Arabic and English fluently." },
            { role: "user", content: prompt }
          ]
        })
      });
      const data = await res.json();
      return data.choices?.[0]?.message?.content || "⚠️ No response from AI.";
    } catch (err) {
      console.error(err);
      return "⚠️ Connection error.";
    }
  }

  // Handle form submission
  chatForm.addEventListener("submit", async e => {
    e.preventDefault();
    const text = userInput.value.trim();
    if (!text) return;
    addMessage(text, "user");
    userInput.value = "";
    const reply = await getAIResponse(text);
    addMessage(reply, "bot");
  });

  // Allow Enter key to send
  userInput.addEventListener("keypress", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      chatForm.dispatchEvent(new Event("submit"));
    }
  });
});
