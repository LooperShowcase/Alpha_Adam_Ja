// updates.js — dynamic updates for Fixit

const updates = [
  {
    date: "October 22, 2025",
    title: "🚀 New AI Chat Added",
    desc: "Alpha AI chatbot is now available to help you with any issue directly from the homepage.",
  },
  {
    date: "October 15, 2025",
    title: "📘 New Guides Section",
    desc: "Check out the new Fixit Guides page for tutorials on computers, phones, and more.",
  },
  {
    date: "October 5, 2025",
    title: "🎨 Design Improvements",
    desc: "The website received a new gradient background and smoother card animations.",
  },
  {
    date: "September 28, 2025",
    title: "🧰 Tools Page Added",
    desc: "Access quick troubleshooting tools for network and system diagnostics.",
  },
];

// Find the container in the HTML
const container = document.getElementById("updates-list");

// If container exists, display updates dynamically
if (container) {
  updates.forEach((update) => {
    const div = document.createElement("div");
    div.className = "update-item";
    div.innerHTML = `
      <div class="update-date">${update.date}</div>
      <div class="update-title">${update.title}</div>
      <div class="update-desc">${update.desc}</div>
    `;
    container.appendChild(div);
  });
}
