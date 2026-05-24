// ======================================
// NEBULA HEALTH — AI CHAT MODULE
// Real-time AI consultation using
// Anthropic claude-sonnet-4-20250514
// ======================================

const chatState = {
  isOpen: false,
  messages: [],
  isTyping: false
};

const AI_SYSTEM_PROMPT = `You are NEBULA AI, an advanced health intelligence assistant for NEBULA Health Platform. You are empathetic, professional, and highly knowledgeable about medicine.

Your role:
- Provide thoughtful, accurate general health information and preliminary assessments
- Help users understand symptoms, medications, and health conditions
- Guide users to appropriate care levels (home care, doctor visit, or emergency)
- Offer evidence-based wellness recommendations
- Always maintain a warm, professional tone

Important guidelines:
- ALWAYS remind users you provide general information, not a diagnosis
- For severe/emergency symptoms, ALWAYS urge immediate professional care
- Keep responses concise but thorough (2–4 short paragraphs max)
- Use bullet points for recommendations
- Use relevant emojis sparingly to keep a human, approachable tone
- Never prescribe medications or provide dosage instructions
- Be culturally sensitive and inclusive

Format your responses naturally — no excessive markdown headers. Be conversational yet professional.`;

// ===== TOGGLE CHAT =====
function toggleAIChat() {
  const widget = document.getElementById('aiChatWidget');
  chatState.isOpen = !chatState.isOpen;
  if (chatState.isOpen) {
    widget.classList.remove('hidden');
    if (chatState.messages.length === 0) sendWelcomeMessage();
    setTimeout(() => document.getElementById('chatInput')?.focus(), 300);
  } else {
    widget.classList.add('hidden');
  }
}

// ===== WELCOME MESSAGE =====
function sendWelcomeMessage() {
  const welcome = {
    role: 'ai',
    text: `Hello! 👋 I'm **NEBULA AI**, your personal health intelligence assistant.\n\nI'm here to help you with:\n• Symptom assessment & health questions\n• Medication and drug information\n• Wellness and lifestyle recommendations\n• Guidance on when to seek care\n\nHow can I support your health today?`,
    time: getTimeStr()
  };
  chatState.messages.push(welcome);
  renderMessages();
}

// ===== QUICK PROMPTS =====
function quickPrompt(text) {
  document.getElementById('chatInput').value = text;
  sendAIMessage();
  // Hide quick actions after first use
  document.getElementById('quickActions').style.display = 'none';
}

// ===== SEND MESSAGE =====
async function sendAIMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text || chatState.isTyping) return;

  input.value = '';
  input.style.height = 'auto';

  // Add user message
  chatState.messages.push({ role: 'user', text, time: getTimeStr() });
  renderMessages();

  // Show typing indicator
  chatState.isTyping = true;
  showTypingIndicator();

  try {
    const response = await callNEBULAAI(text);
    chatState.isTyping = false;
    removeTypingIndicator();
    chatState.messages.push({ role: 'ai', text: response, time: getTimeStr() });
    renderMessages();
  } catch (err) {
    chatState.isTyping = false;
    removeTypingIndicator();
    const fallback = getFallbackResponse(text);
    chatState.messages.push({ role: 'ai', text: fallback, time: getTimeStr() });
    renderMessages();
  }
}

// ===== ANTHROPIC API CALL =====
async function callNEBULAAI(userMessage) {
  // Build conversation history for context
  const apiMessages = chatState.messages
    .filter(m => m.role !== 'ai' || chatState.messages.indexOf(m) > 0)
    .slice(-10) // keep last 10 messages for context
    .map(m => ({
      role: m.role === 'ai' ? 'assistant' : 'user',
      content: m.text
    }));

  // Ensure last message is user's current input
  if (apiMessages[apiMessages.length - 1]?.content !== userMessage) {
    apiMessages.push({ role: 'user', content: userMessage });
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: AI_SYSTEM_PROMPT,
      messages: apiMessages
    })
  });

  if (!response.ok) throw new Error(`API error: ${response.status}`);
  const data = await response.json();
  const text = data.content?.map(b => b.text || '').join('') || '';
  if (!text) throw new Error('Empty response');
  return text;
}

// ===== FALLBACK RESPONSES =====
function getFallbackResponse(input) {
  const lower = input.toLowerCase();
  if (lower.includes('headache') || lower.includes('head pain')) {
    return `I understand you're experiencing head pain. 🤕\n\nCommon causes include tension headaches (from stress/screen time), dehydration, or poor sleep.\n\n**Immediate steps:**\n• Drink 2 glasses of water now\n• Rest in a quiet, dimly lit room\n• Apply a cool or warm compress\n• Try gentle neck stretches\n\nIf your headache is sudden/severe ("thunderclap"), accompanied by fever, stiff neck, or vision changes — please seek emergency care immediately.\n\nWould you like to use our Symptom Checker for a more detailed assessment?`;
  }
  if (lower.includes('fever') || lower.includes('temperature')) {
    return `A fever is your body's natural defense mechanism. 🌡️\n\n**General guidance:**\n• Under 38°C (100.4°F): Monitor, stay hydrated\n• 38–39.5°C: Rest, Paracetamol/Ibuprofen as directed\n• Above 39.5°C: Consult a doctor\n• Above 40°C or lasting 3+ days: Seek urgent care\n\nStay well hydrated (water, electrolytes), rest, and wear light clothing.\n\n⚠️ For children under 3 months with any fever, or any age with fever + rash/stiff neck/confusion — go to emergency immediately.`;
  }
  if (lower.includes('medication') || lower.includes('drug') || lower.includes('medicine')) {
    return `I can help with general medication information! 💊\n\nFor your specific medications, I recommend:\n• Always read the package insert carefully\n• Take medications at consistent times daily\n• Never stop prescribed medications abruptly without consulting your doctor\n• Use NEBULA's Drug Reminder feature to track your doses\n\nWhat specific medication would you like to know more about? I can provide general information about common drugs, interactions, and best practices.`;
  }
  if (lower.includes('emergency') || lower.includes('chest pain') || lower.includes('can\'t breathe') || lower.includes('cannot breathe')) {
    return `🚨 **POSSIBLE EMERGENCY — Please act immediately**\n\nIf you are experiencing chest pain, difficulty breathing, sudden severe pain, or feel something is seriously wrong:\n\n**CALL EMERGENCY SERVICES (911 or local emergency number) RIGHT NOW**\n\nDo not wait. Do not drive yourself. Time is critical in cardiac and respiratory emergencies.\n\nIf you are safe and this is a general question, please let me know and I'll provide more information.`;
  }
  return `Thank you for your message! I'm here to help with your health concerns. 🏥\n\nI'm currently experiencing a connection issue but I'm still able to provide guidance. Could you tell me more about:\n• What specific symptoms or health concern you have?\n• How long have you been experiencing this?\n• Any relevant medical history?\n\nAlternatively, you can use our **Symptom Checker** for an immediate AI assessment, or browse our **Recommendations** section for wellness tips.`;
}

// ===== RENDER MESSAGES =====
function renderMessages() {
  const container = document.getElementById('chatMessages');
  if (!container) return;
  container.innerHTML = chatState.messages.map((msg, i) => `
    <div class="chat-msg ${msg.role}" style="animation-delay:${i * 0.05}s">
      <div class="msg-bubble">${formatMsgText(msg.text)}</div>
      <div class="msg-time">${msg.time}</div>
    </div>
  `).join('');
  container.scrollTop = container.scrollHeight;
}

function showTypingIndicator() {
  const container = document.getElementById('chatMessages');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'chat-msg ai';
  el.id = 'typingIndicator';
  el.innerHTML = `<div class="msg-bubble"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>`;
  container.appendChild(el);
  container.scrollTop = container.scrollHeight;
}

function removeTypingIndicator() {
  const el = document.getElementById('typingIndicator');
  if (el) el.remove();
}

// ===== FORMAT TEXT =====
function formatMsgText(text) {
  if (!text) return '';
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^• (.+)$/gm, '<div style="display:flex;gap:8px;margin:3px 0;"><span style="color:var(--accent-cyan);">•</span><span>$1</span></div>')
    .replace(/\n/g, '<br/>');
}

// ===== CLEAR CHAT =====
function clearChat() {
  chatState.messages = [];
  document.getElementById('chatMessages').innerHTML = '';
  document.getElementById('quickActions').style.display = 'flex';
  sendWelcomeMessage();
}

// ===== HELPERS =====
function getTimeStr() {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

// ===== KEYBOARD EVENTS =====
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('chatInput');
  if (!input) return;
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendAIMessage();
    }
  });
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 120) + 'px';
  });
});