import { Article } from '@/data/articles';
import { SubstackPost } from '@/app/api/substack/route';
import { SquarespacePost } from '@/app/api/squarespace/route';
import { TheOnlineGPPost } from '@/app/api/theonlinegp/route';
import { BlogStorage } from '@/lib/blog-storage';
import Parser from 'rss-parser';

export function createSlug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function extractImageFromContent(content: string): string | null {
  // Try to extract the first image from the content
  // Look for various image patterns including Substack CDN
  const patterns = [
    /<img[^>]+src="([^">]+)"/,
    /src=["']([^"']+\.(?:jpg|jpeg|png|gif|webp))["']/i,
    /https:\/\/substackcdn\.com\/image\/[^"'\s]+/,
    /https:\/\/cdn\.substack\.com\/image\/[^"'\s]+/
  ];
  
  for (const pattern of patterns) {
    const match = content.match(pattern);
    if (match) {
      const imageUrl = match[1] || match[0];
      // Clean up the URL if needed
      return imageUrl.replace(/^["']|["']$/g, '');
    }
  }
  
  return null;
}

function getStockImageForTopic(title: string, description: string): string {
  const text = `${title} ${description}`.toLowerCase();
  
  // Wellness and health related stock images from Unsplash
  if (text.includes('supplement') || text.includes('vitamin') || text.includes('nutrient')) {
    return 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=800&h=600&fit=crop';
  }
  if (text.includes('sleep') || text.includes('rest') || text.includes('recovery')) {
    return 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop';
  }
  if (text.includes('brain') || text.includes('mental') || text.includes('cognitive')) {
    return 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop';
  }
  if (text.includes('fitness') || text.includes('exercise') || text.includes('movement')) {
    return 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop';
  }
  if (text.includes('diet') || text.includes('nutrition') || text.includes('food')) {
    return 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=600&fit=crop';
  }
  if (text.includes('stress') || text.includes('anxiety') || text.includes('calm')) {
    return 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop';
  }
  if (text.includes('hormone') || text.includes('metabolic') || text.includes('metabolism')) {
    return 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop';
  }
  if (text.includes('longevity') || text.includes('aging') || text.includes('cellular')) {
    return 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&h=600&fit=crop';
  }
  if (text.includes('skin') || text.includes('beauty') || text.includes('glow')) {
    return 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=600&fit=crop';
  }
  
  // Default wellness image
  return 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop';
}

export function substackPostToArticle(post: SubstackPost): Article {
  const slug = createSlug(post.title);

  // Try to extract image from content first
  let image = extractImageFromContent(post.content);

  // If no image found, use intelligent stock photo selection
  if (!image) {
    image = getStockImageForTopic(post.title, post.description);
  }

  return {
    id: post.guid,
    category: post.categories[0] || 'Wellness',
    categorySlug: createSlug(post.categories[0] || 'wellness'),
    title: post.title,
    description: post.description || post.contentSnippet,
    image: image,
    href: `/articles/${slug}`,
    publishedDate: post.isoDate || post.pubDate,
  };
}

function getCategoryFromSquarespaceContent(title: string, description: string): string {
  const text = `${title} ${description}`.toLowerCase();

  // Categorize based on content
  if (text.includes('prp') || text.includes('platelet-rich plasma') || text.includes('hair loss') || text.includes('hair restoration')) {
    return 'Wellness';
  }
  if (text.includes('skin') || text.includes('aesthetic') || text.includes('beauty') || text.includes('facial')) {
    return 'Wellness';
  }
  if (text.includes('exosome') || text.includes('regenerative') || text.includes('peptide')) {
    return 'Longevity';
  }
  if (text.includes('hormone') || text.includes('testosterone')) {
    return 'Hormone Health';
  }
  if (text.includes('mental') || text.includes('stress') || text.includes('anxiety')) {
    return 'Mental Health';
  }
  if (text.includes('nutrition') || text.includes('diet') || text.includes('supplement')) {
    return 'Nutrition';
  }

  return 'Wellness';
}

export function squarespacePostToArticle(post: SquarespacePost): Article {
  const slug = createSlug(post.title);

  // Try to extract image from content first
  let image = extractImageFromContent(post.content);

  // If no image found, use intelligent stock photo selection
  if (!image) {
    image = getStockImageForTopic(post.title, post.description);
  }

  const category = getCategoryFromSquarespaceContent(post.title, post.description);

  return {
    id: post.guid,
    category: category,
    categorySlug: createSlug(category),
    title: post.title,
    description: post.description || post.contentSnippet,
    image: image,
    href: `/articles/${slug}`,
    publishedDate: post.isoDate || post.pubDate,
  };
}

function getCategoryFromTheOnlineGPContent(title: string, description: string): string {
  const text = `${title} ${description}`.toLowerCase();

  // Categorize based on content
  if (text.includes('weight loss') || text.includes('ozempic') || text.includes('wegovy') || text.includes('mounjaro') || text.includes('glp-1') || text.includes('saxenda')) {
    return 'Nutrition';
  }
  if (text.includes('mental health') || text.includes('anxiety') || text.includes('depression') || text.includes('stress')) {
    return 'Mental Health';
  }
  if (text.includes('hormone') || text.includes('testosterone') || text.includes('hrt')) {
    return 'Hormone Health';
  }
  if (text.includes('sleep') || text.includes('insomnia')) {
    return 'Sleep Science';
  }
  if (text.includes('uti') || text.includes('infection') || text.includes('antibiotic') || text.includes('treatment') || text.includes('illness')) {
    return 'Wellness';
  }
  if (text.includes('longevity') || text.includes('aging') || text.includes('anti-aging')) {
    return 'Longevity';
  }

  return 'Wellness';
}

export function theonlinegpPostToArticle(post: TheOnlineGPPost): Article {
  const slug = createSlug(post.title);

  // Try to extract image from content first
  let image = extractImageFromContent(post.content);

  // If no image found, use intelligent stock photo selection
  if (!image) {
    image = getStockImageForTopic(post.title, post.description);
  }

  const category = getCategoryFromTheOnlineGPContent(post.title, post.description);

  return {
    id: post.guid,
    category: category,
    categorySlug: createSlug(category),
    title: post.title,
    description: post.description || post.contentSnippet,
    image: image,
    href: `/articles/${slug}`,
    publishedDate: post.isoDate || post.pubDate,
  };
}

const parser = new Parser({
  customFields: {
    item: ['content:encoded', 'dc:creator']
  }
});

async function fetchSubstackPosts(): Promise<SubstackPost[]> {
  try {
    // Check if running on server or client
    const isServer = typeof window === 'undefined';

    if (isServer) {
      // Server-side: Parse RSS directly
      const feed = await parser.parseURL('https://thewellness.substack.com/feed');

      const posts: SubstackPost[] = feed.items.map((item) => ({
        id: item.guid || '',
        title: item.title || '',
        description: item.contentSnippet || '',
        content: item['content:encoded'] || item.content || '',
        link: item.link || '',
        pubDate: item.pubDate || '',
        creator: item['dc:creator'] || item.creator || 'The Wellness',
        categories: item.categories || [],
        guid: item.guid || '',
        isoDate: item.isoDate || '',
        contentSnippet: item.contentSnippet || ''
      }));

      return posts;
    } else {
      // Client-side: Use API route
      const response = await fetch('/api/substack');
      if (!response.ok) {
        throw new Error('Failed to fetch Substack posts');
      }
      const data = await response.json();
      return data.posts || [];
    }
  } catch (error) {
    console.error('Error fetching Substack feed:', error);
    return [];
  }
}

async function fetchSquarespacePosts(): Promise<SquarespacePost[]> {
  try {
    // Check if running on server or client
    const isServer = typeof window === 'undefined';

    if (isServer) {
      // Server-side: Parse RSS directly
      const feed = await parser.parseURL('https://www.thelondonprpclinic.com/blogs?format=rss');

      const posts: SquarespacePost[] = feed.items.map((item) => ({
        id: item.guid || '',
        title: item.title || '',
        description: item.contentSnippet || '',
        content: item['content:encoded'] || item.content || '',
        link: item.link || '',
        pubDate: item.pubDate || '',
        creator: item['dc:creator'] || item.creator || 'The London PRP Clinic',
        categories: item.categories || [],
        guid: item.guid || '',
        isoDate: item.isoDate || '',
        contentSnippet: item.contentSnippet || ''
      }));

      return posts;
    } else {
      // Client-side: Use API route
      const response = await fetch('/api/squarespace');
      if (!response.ok) {
        throw new Error('Failed to fetch Squarespace posts');
      }
      const data = await response.json();
      return data.posts || [];
    }
  } catch (error) {
    console.error('Error fetching Squarespace feed:', error);
    return [];
  }
}

async function fetchTheOnlineGPPosts(): Promise<TheOnlineGPPost[]> {
  try {
    // Check if running on server or client
    const isServer = typeof window === 'undefined';

    if (isServer) {
      // Server-side: Parse RSS directly
      const feed = await parser.parseURL('https://www.theonlinegp.com/blog?format=rss');

      const posts: TheOnlineGPPost[] = feed.items.map((item) => ({
        id: item.guid || '',
        title: item.title || '',
        description: item.contentSnippet || '',
        content: item['content:encoded'] || item.content || '',
        link: item.link || '',
        pubDate: item.pubDate || '',
        creator: item['dc:creator'] || item.creator || 'The Online GP',
        categories: item.categories || [],
        guid: item.guid || '',
        isoDate: item.isoDate || '',
        contentSnippet: item.contentSnippet || ''
      }));

      return posts;
    } else {
      // Client-side: Use API route
      const response = await fetch('/api/theonlinegp');
      if (!response.ok) {
        throw new Error('Failed to fetch The Online GP posts');
      }
      const data = await response.json();
      return data.posts || [];
    }
  } catch (error) {
    console.error('Error fetching The Online GP feed:', error);
    return [];
  }
}

export async function getAllArticles(): Promise<Article[]> {
  try {
    // Fetch from all four sources in parallel
    const [substackPosts, squarespacePosts, theonlinegpPosts, firestoreBlogs] = await Promise.all([
      fetchSubstackPosts(),
      fetchSquarespacePosts(),
      fetchTheOnlineGPPosts(),
      fetchFirestoreBlogs()
    ]);

    // Convert Substack posts to articles
    const substackArticles = substackPosts.map(substackPostToArticle);

    // Convert Squarespace posts to articles
    const squarespaceArticles = squarespacePosts.map(squarespacePostToArticle);

    // Convert The Online GP posts to articles
    const theonlinegpArticles = theonlinegpPosts.map(theonlinegpPostToArticle);

    // Convert Firestore blogs to articles
    const firestoreArticles = firestoreBlogs.map(firestoreBlogToArticle);

    // Combine all four sources
    let allArticles = [...firestoreArticles, ...substackArticles, ...squarespaceArticles, ...theonlinegpArticles];
    
    // Sort by published date (newest first)
    allArticles.sort((a, b) => {
      const dateA = a.publishedDate ? new Date(a.publishedDate).getTime() : 0;
      const dateB = b.publishedDate ? new Date(b.publishedDate).getTime() : 0;
      return dateB - dateA; // Newest first
    });
    
    // Filter out the specific blogs you want to remove
    allArticles = allArticles.filter(article => {
      const titleUpper = article.title.toUpperCase();
      const descUpper = article.description.toUpperCase();
      
      // Filter out aesthetic medicine blog
      if (descUpper.includes('EVIDENCE-BASED GUIDE TO AESTHETIC MEDICINE') ||
          (titleUpper.includes('AESTHETIC MEDICINE') && 
           (descUpper.includes('SKIN REJUVENATION') || 
            descUpper.includes('COLLAGEN STIMULATION') ||
            descUpper.includes('ANTI-AGING TREATMENTS')))) {
        return false;
      }
      
      // Filter out blood biomarkers blog
      if (descUpper.includes('[META DESCRIPTION: DISCOVER HOW BLOOD BIOMARKERS') ||
          descUpper.includes('THAT EARLY INTERVENTION BASED ON') ||
          (titleUpper.includes('BLOOD BIOMARKERS') && 
           (descUpper.includes('PREDICT HEALTH RISKS') || 
            descUpper.includes('EARLY DISEASE DETECTION') ||
            descUpper.includes('COMPREHENSIVE BLOOD TESTING')))) {
        return false;
      }
      
      return true;
    });
    
    return allArticles;
  } catch (error) {
    console.error('Error fetching articles:', error);
    return [];
  }
}

async function fetchFirestoreBlogs() {
  try {
    const storage = new BlogStorage();
    const blogs = await storage.getPublishedBlogs(20); // Fetch up to 20 latest blogs
    return blogs;
  } catch (error) {
    console.error('Error fetching Firestore blogs (index may need to be created):', error);
    // Return empty array instead of throwing, so the site still works with Substack content
    return [];
  }
}

function firestoreBlogToArticle(blog: any): Article {
  // Map service to category for consistency
  const categoryMapping: { [key: string]: string } = {
    'mental-health': 'Mental Health',
    'hormone-therapy': 'Hormone Health',
    'weight-management': 'Nutrition',
    'sleep-medicine': 'Sleep Science',
    'longevity': 'Longevity',
    'fitness': 'Fitness',
    'gut-microbiome': 'Wellness',
    'iv-therapy': 'Wellness',
    'fertility': 'Wellness',
    'mens-health': 'Wellness',
    'womens-health': 'Wellness'
  };
  
  const category = categoryMapping[blog.service] || 'Wellness';
  
  return {
    id: blog.id,
    category: category,
    categorySlug: createSlug(category),
    title: blog.title,
    description: blog.excerpt || blog.metaDescription || '',
    image: blog.featuredImage || getStockImageForTopic(blog.title, blog.excerpt || ''),
    href: `/articles/${blog.slug}`,
    publishedDate: blog.publishedAt?.toISOString() || new Date().toISOString(),
  };
}