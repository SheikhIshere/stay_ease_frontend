import { useState, useEffect, useRef } from 'react';
import { chatService } from '../api/chatService';

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Use crypto.randomUUID() for modern browsers, fallback to timestamp
  const conversationId = useRef(
    sessionStorage.getItem('stay_ease_session') || 
    (window.crypto?.randomUUID?.() || Date.now().toString())
  );

  useEffect(() => {
    sessionStorage.setItem('stay_ease_session', conversationId.current);
    
    const initChat = async () => {
      try {
        const history = await chatService.getHistory(conversationId.current);
        setMessages(history.messages);
      } catch (err) {
        console.error("Session initialization failed:", err);
      }
    };
    initChat();
  }, []);

  const send = async (content) => {
    if (!content.trim()) return;

    // Optimistic UI update
    const userMsg = { role: 'user', content };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const data = await chatService.sendMessage(conversationId.current, content);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: data.response,
        requires_human: data.requires_human 
      }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Error: Could not connect to server.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return { messages, send, isLoading };
}
