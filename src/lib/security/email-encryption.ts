import crypto from 'crypto';

export class SecureEmailService {
  private static readonly ALGORITHM = 'aes-256-gcm';
  private static readonly SALT_LENGTH = 32;
  private static readonly TAG_LENGTH = 16;
  private static readonly IV_LENGTH = 16;

  /**
   * Encrypts sensitive data before storage or transmission
   */
  static encryptData(text: string, password: string): {
    encrypted: string;
    salt: string;
    iv: string;
    tag: string;
  } {
    const salt = crypto.randomBytes(this.SALT_LENGTH);
    const key = crypto.pbkdf2Sync(password, salt, 100000, 32, 'sha256');
    const iv = crypto.randomBytes(this.IV_LENGTH);
    
    const cipher = crypto.createCipheriv(this.ALGORITHM, key, iv);
    
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const tag = cipher.getAuthTag();
    
    return {
      encrypted,
      salt: salt.toString('hex'),
      iv: iv.toString('hex'),
      tag: tag.toString('hex')
    };
  }

  /**
   * Decrypts data
   */
  static decryptData(encryptedData: {
    encrypted: string;
    salt: string;
    iv: string;
    tag: string;
  }, password: string): string {
    const salt = Buffer.from(encryptedData.salt, 'hex');
    const key = crypto.pbkdf2Sync(password, salt, 100000, 32, 'sha256');
    const iv = Buffer.from(encryptedData.iv, 'hex');
    const tag = Buffer.from(encryptedData.tag, 'hex');
    
    const decipher = crypto.createDecipheriv(this.ALGORITHM, key, iv);
    decipher.setAuthTag(tag);
    
    let decrypted = decipher.update(encryptedData.encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }

  /**
   * Generate a secure link with expiration
   */
  static generateSecureLink(data: any, expirationMinutes: number = 60): string {
    const payload = {
      data,
      exp: Date.now() + (expirationMinutes * 60 * 1000)
    };
    
    const secret = process.env.ENCRYPTION_SECRET || '';
    const encrypted = this.encryptData(JSON.stringify(payload), secret);
    
    // Create a base64 URL-safe token
    const token = Buffer.from(JSON.stringify(encrypted)).toString('base64url');
    
    return `${process.env.NEXT_PUBLIC_BASE_URL}/secure-download/${token}`;
  }

  /**
   * Verify and decrypt secure link
   */
  static verifySecureLink(token: string): { valid: boolean; data?: any; error?: string } {
    try {
      const encrypted = JSON.parse(Buffer.from(token, 'base64url').toString());
      const secret = process.env.ENCRYPTION_SECRET || '';
      const decrypted = this.decryptData(encrypted, secret);
      const payload = JSON.parse(decrypted);
      
      if (payload.exp < Date.now()) {
        return { valid: false, error: 'Link has expired' };
      }
      
      return { valid: true, data: payload.data };
    } catch (error) {
      return { valid: false, error: 'Invalid or corrupted link' };
    }
  }
}

/**
 * GDPR-compliant data retention policy
 */
export class DataRetentionService {
  static readonly RETENTION_DAYS = 30; // Keep data for 30 days by default

  /**
   * Schedule data deletion after retention period
   */
  static scheduleDataDeletion(dataId: string, retentionDays: number = this.RETENTION_DAYS) {
    // In production, use a job queue like BullMQ or similar
    // This is a simplified example
    const deletionDate = new Date();
    deletionDate.setDate(deletionDate.getDate() + retentionDays);
    
    // Store deletion schedule in database
    return {
      dataId,
      scheduledDeletion: deletionDate,
      retentionDays
    };
  }
}

/**
 * Audit logging for GDPR compliance
 */
export class AuditLogger {
  static log(event: {
    action: 'data_access' | 'data_download' | 'data_deletion' | 'consent_given' | 'consent_withdrawn';
    userId?: string;
    dataType: string;
    timestamp: Date;
    metadata?: any;
  }) {
    // In production, send to secure logging service
    console.log('[GDPR Audit]', {
      ...event,
      timestamp: event.timestamp.toISOString()
    });
  }
}