const questionBank = [
  {
    keywords: ["hello", "hi", "hey", "greetings"],
    answer: "Hello! I'm Anita's portfolio chatbot. Ask me anything about her skills, projects, or education."
  },
  {
    keywords: ["name", "who", "anita"],
    answer: "My name is Anita Ciociltea. I'm a first-year AI student at the West University of Timișoara."
  },
  {
    keywords: ["study", "studying", "university", "uvt", "ai", "artificial intelligence", "education", "degree"],
    answer: "I study Artificial Intelligence at the West University of Timișoara (UVT), Faculty of Informatics. I'm currently in year 1."
  },
  {
    keywords: ["skill", "skills", "know", "language", "languages", "programming"],
    answer: "My skills include HTML5, CSS3, JavaScript, Python, C/C++, SQL, Git & GitHub, Figma, and Responsive Design."
  },
  {
    keywords: ["project", "projects", "built", "work", "portfolio"],
    answer: "I've worked on: a Portfolio Website (HTML/CSS/JS), a Weather App (React + API), and a Sorting Algorithms benchmark (Python). I also built a Local Bakery Website for a client."
  },
  {
    keywords: ["contact", "email", "reach", "hire", "available"],
    answer: "You can reach me at anita.ciociltea@e-uvt.ro or through the Contact page. I'm open to collaborations!"
  },
  {
    keywords: ["github", "code", "repository", "repo"],
    answer: "My GitHub is github.com/anitaciociltea. You can find my projects and source code there."
  },
  {
    keywords: ["hobby", "hobbies", "free time", "outside", "fun", "interest"],
    answer: "Outside of coding I enjoy photography, hiking, sports, and hanging out with friends."
  },
  {
    keywords: ["css", "html", "web", "design", "flexbox", "grid"],
    answer: "I work with HTML5 and CSS3 including Flexbox, CSS Grid, and media queries for responsive layouts. I also use Figma for UI design."
  },
  {
    keywords: ["bye", "goodbye", "thanks", "thank you", "ciao"],
    answer: "Thanks for stopping by! Feel free to explore the rest of the portfolio. 👋"
  }
];

const fallbackAnswers = [
  "I'm not sure about that — try asking about my skills, projects, or education!",
  "Hmm, I don't have an answer for that. Ask me about my GitHub, projects, or contact details.",
  "I didn't quite catch that. You can try one of the hint buttons below!",
];

const chatWindow = document.getElementById("chat-window");
const chatForm   = document.getElementById("chat-form");
const chatInput  = document.getElementById("chat-input");

function addMessage(text, sender) {
  const bubble = document.createElement("div");
  bubble.classList.add("msg", sender === "bot" ? "msg--bot" : "msg--user");

  if (sender === "bot") {
    const label = document.createElement("strong");
    label.textContent = "Anita's Bot";
    bubble.appendChild(label);
  }

  const content = document.createElement("span");
  content.textContent = text;
  bubble.appendChild(content);

  chatWindow.appendChild(bubble);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getAnswer(userText) {
  const lower = userText.toLowerCase();
  for (const item of questionBank) {
    if (item.keywords.some(kw => lower.includes(kw))) {
      return item.answer;
    }
  }
  return fallbackAnswers[Math.floor(Math.random() * fallbackAnswers.length)];
}

chatForm.addEventListener("submit", function (event) {
  event.preventDefault(); 

  const userText = chatInput.value.trim();
  if (!userText) return;

  addMessage(userText, "user");

  chatInput.value = "";
  chatInput.focus();

  setTimeout(function () {
    const answer = getAnswer(userText);
    addMessage(answer, "bot");
  }, 350);
});

document.querySelectorAll(".hint-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    chatInput.value = btn.textContent;
    chatForm.dispatchEvent(new Event("submit"));
  });
});

window.addEventListener("DOMContentLoaded", function () {
  addMessage("Hi there! Ask me about Anita's skills, projects, education, or how to get in touch.", "bot");
});
