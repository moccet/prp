import { ChatMessage, ChatbotResponse, ConversationContext } from './types';
import { chatbotConfig } from './config';

export class ChatbotClient {
  private sessionId: string;
  private apiEndpoint: string;

  constructor(sessionId?: string) {
    this.sessionId = sessionId || this.generateSessionId();
    this.apiEndpoint = chatbotConfig.apiEndpoint;
  }

  private generateSessionId(): string {
    return `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  async sendMessage(message: string, context?: Partial<ConversationContext>): Promise<ChatbotResponse> {
    try {
      const response = await fetch(`${this.apiEndpoint}/message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          sessionId: this.sessionId,
          context,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to send message: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  }

  async getSessionHistory(): Promise<ChatMessage[]> {
    try {
      const response = await fetch(`${this.apiEndpoint}/session/${this.sessionId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to get session history: ${response.statusText}`);
      }

      const data = await response.json();
      return data.messages || [];
    } catch (error) {
      console.error('Error getting session history:', error);
      return [];
    }
  }

  async endSession(): Promise<void> {
    try {
      await fetch(`${this.apiEndpoint}/session/${this.sessionId}/end`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
    } catch (error) {
      console.error('Error ending session:', error);
    }
  }

  getSessionId(): string {
    return this.sessionId;
  }
}