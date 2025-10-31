async function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  try {
    const apiKey = " your api key"; // ⚠️ حط مفتاح OpenAI تبعك هون

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "أنت Alpha AI، مساعد ذكي يتحدث بالعربية بطلاقة ويقدم إجابات مفيدة." },
          { role: "user", content: message }
        ]
      })
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "حدث خطأ، حاول مرة أخرى.";
    addMessage(reply, "bot");

  } catch (error) {
    console.error(error);
    addMessage("⚠️ حدث خطأ في الاتصال بالذكاء الاصطناعي.", "bot");
  }
}

function addMessage(text, sender) {
  const chatBox = document.getElementById("chat-box");
  const msgDiv = document.createElement("div");
  msgDiv.className = `message ${sender}`;
  msgDiv.innerText = text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// ✅ الإرسال عند الضغط على Enter
document.getElementById("user-input").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    e.preventDefault(); // منع النزول لسطر جديد
    sendMessage(); // إرسال الرسالة
  }
});
const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.container .card');

searchInput.addEventListener('input', () => {
  const filter = searchInput.value.toLowerCase();
  cards.forEach(card => {
    const title = card.querySelector('.card-title').textContent.toLowerCase();
    const desc = card.querySelector('p').textContent.toLowerCase();
    card.style.display = title.includes(filter) || desc.includes(filter) ? 'block' : 'none';
  });
});
