# Task Plan

## Phases
1. **Blueprint (A&D)** - *Completed*
2. **Setup & Foundation** - Create `index.html`, `style.css`, `app.js` (No-Build Architecture).
3. **Core Logic** - Implement `OllamaService` class in `app.js`.
4. **UI Implementation** - Chat Interface, Syntax Highlighting (Prism/Highlight.js via CDN).
5. **Testing & Polish** - Connectivity tests, Animations.

## Goals
- Create a **Serverless/No-Build** web-based Chat UI.
- Integrate with local Ollama (handle `codellama` or trigger pull for `llama3.2`).
- Store and strictly use a custom System Prompt.

## Checklist
- [x] Initialize Project Memory
- [x] Define Data Schema
- [x] Approve Blueprint
- [ ] **Setup**: Create `index.html` structure.
- [ ] **Setup**: Create `style.css` (Premium Dark Mode, Glassmorphism).
- [ ] **Setup**: Create `app.js` (Modules).
- [ ] **Logic**: Create `OllamaClient` class.
- [ ] **Logic**: Define `TEMPLATE` constant.
- [ ] **UI**: Build Chat Layout.
- [ ] **UI**: Build Message Rendering (Markdown).
- [ ] **Integration**: Connect UI to Ollama.
- [ ] **Polish**: Add loading states and micro-animations.
