// App.js (Layer 2: Navigation)
// Routes interactions between User Interface and Layer 3 Tools

import { OllamaTool } from './tools/ollama-tool.js';
import { TEMPLATES } from './tools/templates.js';

// --- State ---
const state = {
    currentModel: null,
    isGenerating: false,
    ollama: new OllamaTool() // Initialize Tool
};

// --- DOM Elements ---
const DOM = {
    messagesArea: document.getElementById('messagesArea'),
    userInput: document.getElementById('userInput'),
    sendBtn: document.getElementById('sendBtn'),
    statusIndicator: document.getElementById('statusIndicator'),
    modelName: document.getElementById('modelName')
};

// --- Initialization ---
async function init() {
    adjustTextareaHeight();

    try {
        const isConnected = await state.ollama.checkConnection();
        if (isConnected) {
            await resolveModel();
        } else {
            setConnectionStatus('error', 'Ollama Offline');
            addSystemMessage("🚨 **Critical Error**: Cannot connect to Ollama. Please ensure it is running.");
        }
    } catch (e) {
        console.error(e);
        setConnectionStatus('error', 'Connection Failed');
    }

    // Event Listeners
    DOM.sendBtn.addEventListener('click', (e) => {
        console.log("Send button clicked"); // Debug
        handleSend();
    });
    DOM.userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    });
    DOM.userInput.addEventListener('input', adjustTextareaHeight);
}

// --- Logic ---

async function resolveModel() {
    try {
        const models = await state.ollama.getModels();
        console.log("Available models:", models);

        const hasLlama3 = models.some(m => m.includes('llama3.2'));
        const hasCodeLlama = models.some(m => m.includes('codellama'));

        if (hasLlama3) {
            state.currentModel = models.find(m => m.includes('llama3.2'));
            setConnectionStatus('active', state.currentModel);
        } else if (hasCodeLlama) {
            state.currentModel = models.find(m => m.includes('codellama'));
            setConnectionStatus('active', state.currentModel);
            addSystemMessage(`⚠️ **Model Warning**: 'llama3.2' not found. Falling back to '${state.currentModel}'. Performance may vary.`);
        } else if (models.length > 0) {
            state.currentModel = models[0];
            setConnectionStatus('active', state.currentModel);
            addSystemMessage(`⚠️ **Model Warning**: Using available model '${state.currentModel}'.`);
        } else {
            setConnectionStatus('error', 'No Models Found');
            addSystemMessage("❌ No models found in Ollama. Please run `ollama pull llama3.2`.");
        }
    } catch (e) {
        setConnectionStatus('error', 'Model Check Failed');
    }
}

async function handleSend() {
    const content = DOM.userInput.value.trim();
    if (!content || state.isGenerating) return;

    // 1. User Message
    addUserMessage(content);
    DOM.userInput.value = '';
    adjustTextareaHeight();

    // 2. Prepare Request
    state.isGenerating = true;
    updateSendButtonState();

    // 3. Create Placeholder
    const assistantMsgId = addAssistantPlaceholder();
    let fullResponse = "";

    try {
        // 4. Stream Request using Tool
        const messages = [
            { role: 'system', content: TEMPLATES.TEST_GENERATOR },
            { role: 'user', content: content }
        ];

        for await (const json of state.ollama.chatStream(state.currentModel, messages)) {
            if (json.message && json.message.content) {
                fullResponse += json.message.content;
                updateAssistantMessage(assistantMsgId, fullResponse);
            }
            if (json.done) {
                state.isGenerating = false;
            }
        }

    } catch (e) {
        updateAssistantMessage(assistantMsgId, fullResponse + "\n\n**[Error generating response]**");
        console.error(e);
    } finally {
        state.isGenerating = false;
        updateSendButtonState();
    }
}

// --- UI Helpers ---

function setConnectionStatus(type, text) {
    DOM.statusIndicator.className = 'status-indicator ' + type;
    DOM.modelName.textContent = text;
}

function adjustTextareaHeight() {
    DOM.userInput.style.height = 'auto';
    DOM.userInput.style.height = Math.min(DOM.userInput.scrollHeight, 200) + 'px';
}

function updateSendButtonState() {
    if (state.isGenerating) {
        DOM.sendBtn.disabled = true;
        DOM.sendBtn.innerHTML = '<div class="loading-dots"><span></span><span></span><span></span></div>';
    } else {
        DOM.sendBtn.disabled = false;
        DOM.sendBtn.innerHTML = '<i class="ph-bold ph-paper-plane-right"></i>';
    }
}

function scrollToBottom() {
    DOM.messagesArea.scrollTop = DOM.messagesArea.scrollHeight;
}

function addUserMessage(text) {
    const div = document.createElement('div');
    div.className = 'message user';
    div.innerHTML = `
    <div class="message-label">You</div>
    <div class="message-content">${escapeHtml(text)}</div>
  `;
    DOM.messagesArea.appendChild(div);
    scrollToBottom();
}

function addSystemMessage(markdown) {
    const div = document.createElement('div');
    div.className = 'message assistant';
    div.innerHTML = `
    <div class="message-label">System</div>
    <div class="message-content">${marked.parse(markdown)}</div>
  `;
    DOM.messagesArea.appendChild(div);
    scrollToBottom();
}

function addAssistantPlaceholder() {
    const id = 'msg-' + Date.now();
    const div = document.createElement('div');
    div.className = 'message assistant';
    div.id = id;
    div.innerHTML = `
    <div class="message-label">Assistant</div>
    <div class="message-content"><span class="cursor">|</span></div>
  `;
    DOM.messagesArea.appendChild(div);
    scrollToBottom();
    return id;
}

function updateAssistantMessage(id, markdown) {
    const div = document.getElementById(id);
    if (div) {
        const contentDiv = div.querySelector('.message-content');
        contentDiv.innerHTML = marked.parse(markdown);

        // Phase 4: S - Stylize (Syntax Highlighting + Copy)
        if (window.Prism) {
            // Highlight all code blocks
            contentDiv.querySelectorAll('pre code').forEach((block) => {
                Prism.highlightElement(block);

                // Add Copy Button (if not already present on parent pre)
                const pre = block.parentElement;
                if (!pre.querySelector('.copy-btn')) {
                    pre.style.position = 'relative';
                    const btn = document.createElement('button');
                    btn.className = 'copy-btn';
                    btn.innerHTML = '<i class="ph-bold ph-copy"></i>';
                    btn.onclick = () => {
                        navigator.clipboard.writeText(block.innerText);
                        btn.innerHTML = '<i class="ph-bold ph-check"></i>';
                        setTimeout(() => btn.innerHTML = '<i class="ph-bold ph-copy"></i>', 2000);
                    };
                    pre.appendChild(btn);
                }
            });
        }
    }
    scrollToBottom();
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function (m) { return map[m]; });
}

// Start
init();
