# Findings

## Research
- Goal: Build a Local LLM Testcase Generator using Ollama (Llama 3.2).
- Stack: React (Vite) for UI, interacting with local Ollama instance.
- Model: `llama3.2`.

## Discoveries
- **Integrations**: Ollama is the sole external dependency.
- **Source of Truth**: User manual input via Chat UI.
- **Delivery**: Display generated test cases in the Chat UI.
- **template**: We need to store a specific system prompt/template in the codebase to guide the LLM.

## Constraints
- Must use Local Ollama.
- Must use Llama 3.2 model.
- Aesthetics must be premium (as per "Antigravity" persona).
