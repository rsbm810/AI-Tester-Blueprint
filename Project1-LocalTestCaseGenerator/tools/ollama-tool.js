// Layer 3: Tools - Ollama Client
// Deterministic module for API communication

export class OllamaTool {
    constructor(baseUrl = 'http://localhost:11434') {
        this.baseUrl = baseUrl;
    }

    async checkConnection() {
        try {
            const res = await fetch(`${this.baseUrl}/api/tags`);
            return res.ok;
        } catch {
            return false;
        }
    }

    async getModels() {
        try {
            const res = await fetch(`${this.baseUrl}/api/tags`);
            const data = await res.json();
            return data.models.map(m => m.name);
        } catch {
            return [];
        }
    }

    async *chatStream(model, messages) {
        const response = await fetch(`${this.baseUrl}/api/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ model, messages, stream: true })
        });

        if (!response.body) throw new Error("No response body");

        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split('\n').filter(line => line.trim() !== '');

            for (const line of lines) {
                try {
                    const json = JSON.parse(line);
                    yield json;
                } catch (e) {
                    console.error("JSON Parse Error", e);
                }
            }
        }
    }
}
