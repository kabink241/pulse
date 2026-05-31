// frontend/src/api.js
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export async function streamChat({ messages, onToken, onDone, onError }) {
  try {
    const response = await fetch(`${API_URL}/api/chat/stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      for (const line of chunk.split('\n')) {
        if (!line.startsWith('data:')) continue;
        try {
          const data = JSON.parse(line.slice(5).trim());
          if (data.type === 'text') onToken(data.content);
          if (data.type === 'done') { onDone(); return; }
        } catch (e) { /* partial JSON, skip */ }
      }
    }
    onDone();
  } catch (err) {
    onError(err.message);
  }
}