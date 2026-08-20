const chatWindow = document.querySelector('#chatWindow');
const chatForm = document.querySelector('#chatForm');
const userInput = document.querySelector('#userInput');
const suggestionButtons = document.querySelectorAll('[data-prompt]');

const replies = [
  'Absolutely — here is a polished way to approach that: start with the goal, keep the tone clear, and end with a confident next step.',
  'Great question. I recommend breaking it into three simple actions: clarify the outcome, choose the best priority, and review your progress.',
  'I can help with that. A professional response should be concise, warm, and specific to the person you are addressing.',
  'Here is an engaging idea: make it useful, easy to understand, and memorable with one strong takeaway.',
];

function addMessage(text, sender) {
  const message = document.createElement('article');
  message.className = `message ${sender}`;
  const paragraph = document.createElement('p');
  paragraph.textContent = text;
  message.append(paragraph);
  chatWindow.append(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getReply(input) {
  const normalized = input.toLowerCase();

  if (normalized.includes('email')) {
    return 'Subject: Quick Update — Hi, I hope you are doing well. I wanted to share a brief update and suggest the next step. Please let me know what works best for you.';
  }

  if (normalized.includes('study') || normalized.includes('schedule')) {
    return 'Try a focused study plan: 45 minutes of deep work, 10 minutes of review, and a short break. Repeat this for your top two subjects first.';
  }

  if (normalized.includes('idea') || normalized.includes('project')) {
    return 'Three strong ideas: a portfolio chatbot, a smart task organizer, or a simple learning dashboard that tracks goals and progress.';
  }

  return replies[Math.floor(Math.random() * replies.length)];
}

function handlePrompt(text) {
  const cleanText = text.trim();

  if (!cleanText) return;

  addMessage(cleanText, 'user');
  userInput.value = '';

  window.setTimeout(() => {
    addMessage(getReply(cleanText), 'bot');
  }, 500);
}

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  handlePrompt(userInput.value);
});

suggestionButtons.forEach((button) => {
  button.addEventListener('click', () => handlePrompt(button.dataset.prompt));
});
