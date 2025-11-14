const chatbox = document.getElementById('chatbox');
const input = document.getElementById('user-input');
const sendBtn = document.querySelector('.chat-input-area button');

let isGenerating = false;
let typingBubble = null;

document.addEventListener('DOMContentLoaded', () => {
  appendMessage('system', 'This chatbot is for demonstration and entertainment purposes only (Beta).');

  // ✅ Dynamically resize textarea
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = `${input.scrollHeight}px`;
  });

  // ✅ Prevent sending during generation
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!isGenerating) {
        sendMessage();
      }
    }
  });
});

async function sendMessage() {
  const userText = input.value.trim();
  if (!userText || isGenerating) return;

  isGenerating = true;
  appendMessage('user', userText);
  input.value = '';
  input.style.height = '48px';

  sendBtn.disabled = true;
  sendBtn.classList.add('disabled');

  showTyping();

  try {
    const res = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'satoshi-nakamoto',
        prompt: userText,
        stream: false
      })
    });

    const data = await res.json();
    let cleanResponse = (data.response || '').replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
    if (!cleanResponse) cleanResponse = data.response;

    await typeIntoBubble(cleanResponse || "⚠️ No valid response received from the model.");
  } catch (err) {
    console.error("❌ Error:", err);
    typeIntoBubble("⚠️ Error: Could not connect to the model.");
  } finally {
    sendBtn.disabled = false;
    sendBtn.classList.remove('disabled');
    isGenerating = false;
    input.focus();
  }
}

function appendMessage(sender, text) {
  const wrapper = document.createElement('div');
  wrapper.className = 'message-wrapper ' + sender;

  if (sender !== 'system') {
    const label = document.createElement('div');
    label.className = 'sender-label ' + sender;
    label.textContent = sender === 'user' ? 'You:' : 'Satoshi:';
    wrapper.appendChild(label);
  }

  const bubble = document.createElement('div');
  bubble.className = 'message ' + sender;
  bubble.textContent = text;

  wrapper.appendChild(bubble);
  chatbox.appendChild(wrapper);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function showTyping() {
  const wrapper = document.createElement('div');
  wrapper.className = 'message-wrapper satoshi';
  wrapper.id = 'typing-indicator';

  const label = document.createElement('div');
  label.className = 'sender-label satoshi';
  label.textContent = 'Satoshi:';
  wrapper.appendChild(label);

  const bubble = document.createElement('div');
  bubble.className = 'message satoshi typing-indicator';
  bubble.innerHTML = `<div class="dots"><span></span><span></span><span></span></div>`;
  wrapper.appendChild(bubble);

  typingBubble = bubble;
  chatbox.appendChild(wrapper);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function typeIntoBubble(text) {
  return new Promise(resolve => {
    if (!typingBubble) return resolve();

    typingBubble.innerHTML = '';
    typingBubble.classList.remove('typing-indicator');

    const span = document.createElement('span');
    typingBubble.appendChild(span);

    let i = 0;
    const speed = 20;

    function typeChar() {
      if (i < text.length) {
        span.textContent += text.charAt(i++);
        if (chatbox.scrollHeight - chatbox.scrollTop <= chatbox.clientHeight + 100) {
          chatbox.scrollTop = chatbox.scrollHeight;
        }
        setTimeout(typeChar, speed);
      } else {
        resolve();
      }
    }

    typeChar();
  });
}
