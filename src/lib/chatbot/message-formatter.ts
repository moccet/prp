import { ChatMessage } from './types';

export interface FormattedMessage {
  content: string;
  type: 'text' | 'option' | 'header';
  metadata?: {
    title?: string;
    price?: string;
    description?: string;
  };
}

export interface FormattedMessageGroup {
  messages: FormattedMessage[];
  hasOptions: boolean;
}

export class MessageFormatter {
  /**
   * Main entry point - formats a message and splits lists into separate messages
   */
  formatMessage(content: string): FormattedMessageGroup {
    // First, clean asterisks and formatting
    content = this.cleanFormatting(content);
    
    // Check for intro phrase
    const introMatch = content.match(/^([^:]+(?:overview|recommendations?|options?|services?)[^:]*:)\s*/i);
    let intro = '';
    let mainContent = content;
    
    if (introMatch) {
      intro = introMatch[1].trim();
      mainContent = content.substring(introMatch[0].length);
    }
    
    const messages: FormattedMessage[] = [];
    
    // Add intro if exists
    if (intro) {
      messages.push({ content: intro, type: 'header' });
    }
    
    // Try different extraction methods
    let items = this.extractPriceItems(mainContent) ||
                this.extractNumberedItems(mainContent) ||
                this.extractBulletItems(mainContent) ||
                this.extractColonItems(mainContent);
    
    if (items && items.length > 0) {
      messages.push(...items);
    } else {
      // No list found, return as single message
      messages.push({ content: mainContent, type: 'text' });
    }
    
    return {
      messages,
      hasOptions: messages.some(m => m.type === 'option')
    };
  }
  
  /**
   * Extract items with prices (e.g., "Hair PRP (£395): description")
   */
  private extractPriceItems(content: string): FormattedMessage[] | null {
    const messages: FormattedMessage[] = [];
    
    // Split by sentence-ending periods that are followed by a capital letter or end
    const sentences = content.split(/\.(?=\s*[A-Z]|$)/).map(s => s.trim()).filter(s => s);
    
    // Process each sentence
    sentences.forEach(sentence => {
      // Check if sentence contains a price pattern
      const pricePattern = /^([^(]+)\s*\(£(\d+(?:\.\d{2})?)\)\s*:\s*(.+)$/;
      const match = sentence.match(pricePattern);
      
      if (match) {
        const [_, name, price, description] = match;
        messages.push({
          content: sentence,
          type: 'option',
          metadata: {
            title: name.trim(),
            price: `£${price}`,
            description: description.trim()
          }
        });
      } else if (sentence.length > 10) {
        // Only add as text if it's substantial
        messages.push({ content: sentence, type: 'text' });
      }
    });
    
    // Only return if we found at least 2 price items
    const priceItems = messages.filter(m => m.type === 'option');
    if (priceItems.length >= 2) {
      return messages;
    }
    
    return null;
  }
  
  /**
   * Extract numbered list items
   */
  private extractNumberedItems(content: string): FormattedMessage[] | null {
    const pattern = /(\d+)\.\s*([^0-9]+?)(?=\d+\.|$)/g;
    const matches = Array.from(content.matchAll(pattern));
    
    if (matches.length < 2) return null;
    
    return matches.map(match => ({
      content: match[0].trim(),
      type: 'text' as const
    }));
  }
  
  /**
   * Extract bullet list items
   */
  private extractBulletItems(content: string): FormattedMessage[] | null {
    const lines = content.split(/[•\-\*]/).filter(line => line.trim());
    
    if (lines.length < 2) return null;
    
    return lines.map(line => {
      const trimmed = line.trim();
      // Check if it has a price
      const priceMatch = trimmed.match(/^([^£]+)(£\d+(?:\.\d{2})?)(.*)$/);
      
      if (priceMatch) {
        return {
          content: trimmed,
          type: 'option' as const,
          metadata: {
            title: priceMatch[1].trim().replace(/\s*-\s*$/, ''),
            price: priceMatch[2],
            description: priceMatch[3].trim()
          }
        };
      }
      
      return { content: trimmed, type: 'text' as const };
    });
  }
  
  /**
   * Extract colon-separated items
   */
  private extractColonItems(content: string): FormattedMessage[] | null {
    // Match "Option/Choice X: description" patterns
    const pattern = /(?:Option|Choice|Service)\s+\w+\s*:\s*([^.]+(?:\.|$))/gi;
    const matches = Array.from(content.matchAll(pattern));
    
    if (matches.length < 2) return null;
    
    return matches.map(match => {
      const fullText = match[0].trim();
      const colonIndex = fullText.indexOf(':');
      
      if (colonIndex > 0) {
        const title = fullText.substring(0, colonIndex).trim();
        const description = fullText.substring(colonIndex + 1).trim();
        
        // Check for price in the description
        const priceMatch = description.match(/\(£(\d+(?:\.\d{2})?)\)/);
        
        if (priceMatch) {
          return {
            content: fullText,
            type: 'option' as const,
            metadata: {
              title: title,
              price: priceMatch[0].replace(/[()]/g, ''),
              description: description.replace(priceMatch[0], '').trim()
            }
          };
        }
        
        return {
          content: fullText,
          type: 'option' as const,
          metadata: { title, description }
        };
      }
      
      return { content: fullText, type: 'text' as const };
    });
  }
  
  /**
   * Remove asterisks and clean formatting
   */
  private cleanFormatting(content: string): string {
    return content
      // Remove bold asterisks
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      // Remove single asterisks
      .replace(/\*/g, '')
      // Clean up whitespace
      .replace(/\s+/g, ' ')
      .trim();
  }
}