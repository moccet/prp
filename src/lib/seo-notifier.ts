/**
 * SEO Notification Service
 * Automatically notifies search engines when new content is published
 * Similar to Squarespace's automatic search engine notification system
 */

export interface SEONotificationResult {
  success: boolean;
  service: string;
  message: string;
  error?: string;
}

export interface NotifyOptions {
  urls: string[];
  notifyIndexNow?: boolean;
  notifyGoogle?: boolean;
}

export class SEONotifier {
  private baseUrl: string;
  private indexNowKey: string;

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl || process.env.NEXT_PUBLIC_BASE_URL || 'https://www.thewellnesslondon.com';
    this.indexNowKey = 'a5c3b8f9e2d1476890c3d5e7f2a4b1c8';
  }

  /**
   * Main notification method - notifies all configured search engines
   */
  async notifySearchEngines(urls: string | string[]): Promise<SEONotificationResult[]> {
    const urlArray = Array.isArray(urls) ? urls : [urls];
    const results: SEONotificationResult[] = [];

    // Ensure URLs are absolute
    const absoluteUrls = urlArray.map(url => {
      if (url.startsWith('http')) return url;
      return `${this.baseUrl}${url.startsWith('/') ? url : `/${url}`}`;
    });

    console.log(`📢 Notifying search engines about ${absoluteUrls.length} URL(s)`);

    // Notify IndexNow (Bing, Yandex)
    const indexNowResult = await this.notifyIndexNow(absoluteUrls);
    results.push(indexNowResult);

    // Could add Google Search Console API here in the future
    // const googleResult = await this.notifyGoogle(absoluteUrls);
    // results.push(googleResult);

    return results;
  }

  /**
   * Notify IndexNow API (instant indexing for Bing & Yandex)
   */
  private async notifyIndexNow(urls: string[]): Promise<SEONotificationResult> {
    try {
      console.log('🚀 Submitting to IndexNow API...');

      const response = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          host: this.baseUrl.replace('https://', '').replace('http://', ''),
          key: this.indexNowKey,
          keyLocation: `${this.baseUrl}/${this.indexNowKey}.txt`,
          urlList: urls,
        }),
      });

      if (response.ok || response.status === 202) {
        console.log('✅ IndexNow: Successfully submitted');
        return {
          success: true,
          service: 'IndexNow (Bing, Yandex)',
          message: `Submitted ${urls.length} URL(s) for indexing`,
        };
      }

      // IndexNow returns 202 for success, but also sometimes 200
      if (response.status === 200) {
        console.log('✅ IndexNow: Successfully submitted (200 response)');
        return {
          success: true,
          service: 'IndexNow (Bing, Yandex)',
          message: `Submitted ${urls.length} URL(s) for indexing`,
        };
      }

      const errorText = await response.text().catch(() => 'Unknown error');
      console.warn(`⚠️ IndexNow returned status ${response.status}: ${errorText}`);

      return {
        success: false,
        service: 'IndexNow (Bing, Yandex)',
        message: `HTTP ${response.status}`,
        error: errorText,
      };
    } catch (error: any) {
      console.error('❌ IndexNow error:', error.message);
      return {
        success: false,
        service: 'IndexNow (Bing, Yandex)',
        message: 'Failed to submit',
        error: error.message,
      };
    }
  }

  /**
   * Notify Google Search Console (requires Google Indexing API setup)
   * Placeholder for future implementation
   */
  private async notifyGoogle(urls: string[]): Promise<SEONotificationResult> {
    // TODO: Implement Google Search Console API integration
    // Requires Google Cloud project with Indexing API enabled
    // and service account credentials

    console.log('ℹ️ Google Search Console API not configured (optional)');
    return {
      success: true,
      service: 'Google Search Console',
      message: 'Not configured (Google will crawl via sitemap)',
    };
  }

  /**
   * Convenience method for notifying about a single blog post
   */
  async notifyBlogPublished(slug: string): Promise<SEONotificationResult[]> {
    const articleUrl = `${this.baseUrl}/articles/${slug}`;
    console.log(`📝 Blog published: ${articleUrl}`);
    return this.notifySearchEngines([articleUrl]);
  }

  /**
   * Convenience method for notifying about multiple blog posts
   */
  async notifyMultipleBlogs(slugs: string[]): Promise<SEONotificationResult[]> {
    const articleUrls = slugs.map(slug => `${this.baseUrl}/articles/${slug}`);
    console.log(`📚 Multiple blogs published: ${articleUrls.length} articles`);
    return this.notifySearchEngines(articleUrls);
  }

  /**
   * Log notification results in a user-friendly format
   */
  static logResults(results: SEONotificationResult[]): void {
    console.log('\n📊 SEO Notification Results:');
    console.log('════════════════════════════════════');

    results.forEach(result => {
      const icon = result.success ? '✅' : '❌';
      console.log(`${icon} ${result.service}: ${result.message}`);
      if (result.error) {
        console.log(`   Error: ${result.error}`);
      }
    });

    console.log('════════════════════════════════════\n');
  }
}

// Export singleton instance
export const seoNotifier = new SEONotifier();
