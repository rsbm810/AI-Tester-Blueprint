# Test Generation SOP

## Goal
To generate deterministic, high-quality test cases for a provided code snippet using a local LLM.

## Inputs
- **User Code/Logic**: The source code (text).
- **Model**: Specific Ollama model (e.g., `llama3.2`).
- **Template**: The strict System Prompt defined in `architecture/templates.md` (or equivalent).

## Logic (The Generator Protocol)
1. **Validate Input**: Ensure user has provided non-empty content.
2. **Contextualize**: Wrap the input in the `SYSTEM_TEMPLATE`.
3. **Invoke LLM**: Send the payload to the Ollama `/api/chat` endpoint.
4. **Stream Response**: Capture chunks and assemble the final Markdown.
5. **Render**: Display the output in the Chat Interface.

## Edge Cases
- **Ollama Offline**: Fail gracefully with a "Connection Error" message.
- **Model Missing**: Fallback to `codellama` or first available model.
- **Empty Response**: Retry once, then alert user.
- **Hallucination**: If output format is wrong, user must manually refine prompt (or future: use a validation tool).
