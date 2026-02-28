# Project Constitution (gemini.md)

## Data Schemas

### Payload Definition
The core exchange is a **Chat Completion** request to Ollama.
```json
{
  "model": "llama3.2",
  "messages": [
    { "role": "system", "content": "<PRE_DEFINED_TEMPLATE>" },
    { "role": "user", "content": "<USER_INPUT_CODE_OR_DESCRIPTION>" }
  ],
  "stream": true
}
```

## Behavioral Rules
- **Template Enforced**: Every request MUST wrap the user input with the project's defined prompt template.
- **Llama 3.2**: The system defaults to `llama3.2` but falls back gracefully.
- **Chat Interface**: The UI must behave like a chat (User input -> Assistant response).

## Architectural Invariants
- **Local-First**: No external API calls to cloud providers.
- **No-Build**: Vanilla HTML/CSS/JS for zero-dependency portability.

---

# Maintenance Log (Phase 5: Documentation)

## Startup Instructions
1. Ensure **Ollama** is running (`ollama serve`).
2. Double-click `start_app.bat` to launch the generator.

## Configuration
- **Prompt Template**: Located in `tools/templates.js`. Update this file to change how the AI generates tests.
- **Model Selection**: Logic is in `app.js` (`resolveModel`). Default order: `llama3.2` -> `codellama`.

## Troubleshooting
| Issue | Cause | Fix |
| :--- | :--- | :--- |
| **"Ollama Offline"** | Ollama service not running | Run `ollama serve` in terminal. |
| **"No Models Found"** | No models installed | Run `ollama pull llama3.2`. |
| **Markdown not rendering** | Script CDN blocked | Check internet connection or download `marked.min.js` locally. |

## Future Improvements
- Add "Save to File" button to directly creating `.py` or `.js` files.
- Add "History" sidebar to save previous sessions.
