const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const chatService = {
  async sendMessage(conversationId, message) {
    const response = await fetch(`${BASE_URL}/chat/${conversationId}/message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    if (!response.ok) throw new Error('Failed to send message');
    return response.json();
  },

  async getHistory(conversationId) {
    const response = await fetch(`${BASE_URL}/chat/${conversationId}/history`);
    if (!response.ok) throw new Error('Failed to fetch history');
    return response.json();
  }
};
