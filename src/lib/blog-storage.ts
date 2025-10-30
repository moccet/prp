import { db } from '@/lib/firebase';
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';
import { seoNotifier } from '@/lib/seo-notifier';

export interface Blog {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  slug: string;
  service: string;
  author: string;
  status: 'draft' | 'scheduled' | 'published';
  publishedAt?: Date;
  scheduledFor?: Date;
  createdAt: Date;
  updatedAt: Date;
  views?: number;
  tags?: string[];
  featuredImage?: string;
  // SEO/AIO fields
  metaDescription?: string;
  focusKeyword?: string;
  relatedKeywords?: string[];
  quickAnswer?: string;
  faqSection?: Array<{ question: string; answer: string }>;
  schemaMarkup?: string;
  lastModified?: Date;
  readingTime?: number;
  internalLinks?: Array<{ text: string; url: string }>;
}

export class BlogStorage {
  private collectionName = 'blogs';

  async createBlog(blogData: Omit<Blog, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const blogId = `blog_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Calculate reading time (assuming 200 words per minute)
      const wordCount = blogData.content.split(' ').length;
      const readingTime = Math.ceil(wordCount / 200);
      
      const blog: Blog = {
        ...blogData,
        id: blogId,
        createdAt: new Date(),
        updatedAt: new Date(),
        lastModified: new Date(),
        views: 0,
        readingTime
      };

      // Clean undefined values for Firestore
      const firestoreData: any = {
        ...blog,
        createdAt: Timestamp.fromDate(blog.createdAt),
        updatedAt: Timestamp.fromDate(blog.updatedAt),
        lastModified: Timestamp.fromDate(blog.lastModified || blog.updatedAt),
        faqSection: blog.faqSection || [],
        relatedKeywords: blog.relatedKeywords || [],
        internalLinks: blog.internalLinks || []
      };
      
      // Only add optional date fields if they exist
      if (blog.publishedAt) {
        firestoreData.publishedAt = Timestamp.fromDate(blog.publishedAt);
      }
      if (blog.scheduledFor) {
        firestoreData.scheduledFor = Timestamp.fromDate(blog.scheduledFor);
      }
      
      // Remove undefined fields
      Object.keys(firestoreData).forEach(key => {
        if (firestoreData[key] === undefined) {
          delete firestoreData[key];
        }
      });
      
      await setDoc(doc(db, this.collectionName, blogId), firestoreData);

      return blogId;
    } catch (error) {
      console.error('Error creating blog:', error);
      throw new Error('Failed to create blog');
    }
  }

  async getBlogById(blogId: string): Promise<Blog | null> {
    try {
      const docRef = doc(db, this.collectionName, blogId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        return {
          ...data,
          id: docSnap.id,
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate(),
          lastModified: data.lastModified?.toDate(),
          publishedAt: data.publishedAt?.toDate(),
          scheduledFor: data.scheduledFor?.toDate(),
          faqSection: data.faqSection || [],
          relatedKeywords: data.relatedKeywords || [],
          internalLinks: data.internalLinks || []
        } as Blog;
      }

      return null;
    } catch (error) {
      console.error('Error getting blog:', error);
      throw new Error('Failed to get blog');
    }
  }

  async getBlogBySlug(slug: string): Promise<Blog | null> {
    try {
      const q = query(
        collection(db, this.collectionName),
        where('slug', '==', slug),
        where('status', '==', 'published'),
        limit(1)
      );

      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        const data = doc.data();
        return {
          ...data,
          id: doc.id,
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate(),
          lastModified: data.lastModified?.toDate(),
          publishedAt: data.publishedAt?.toDate(),
          scheduledFor: data.scheduledFor?.toDate(),
          faqSection: data.faqSection || [],
          relatedKeywords: data.relatedKeywords || [],
          internalLinks: data.internalLinks || []
        } as Blog;
      }

      return null;
    } catch (error) {
      console.error('Error getting blog by slug:', error);
      throw new Error('Failed to get blog by slug');
    }
  }

  async getPublishedBlogs(limitCount: number = 10): Promise<Blog[]> {
    try {
      const q = query(
        collection(db, this.collectionName),
        where('status', '==', 'published'),
        orderBy('publishedAt', 'desc'),
        limit(limitCount)
      );

      const querySnapshot = await getDocs(q);
      const blogs: Blog[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        blogs.push({
          ...data,
          id: doc.id,
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate(),
          lastModified: data.lastModified?.toDate(),
          publishedAt: data.publishedAt?.toDate(),
          scheduledFor: data.scheduledFor?.toDate(),
          faqSection: data.faqSection || [],
          relatedKeywords: data.relatedKeywords || [],
          internalLinks: data.internalLinks || []
        } as Blog);
      });

      return blogs;
    } catch (error: any) {
      // If it's an index error, provide helpful message
      if (error?.code === 'failed-precondition' && error.message?.includes('index')) {
        console.error('Firestore index required. Please create the index using the Firebase console link in the error message above.');
      }
      console.error('Error getting published blogs:', error);
      // Return empty array instead of throwing, so the app doesn't crash
      return [];
    }
  }

  async getScheduledBlogs(): Promise<Blog[]> {
    try {
      const now = Timestamp.now();
      const q = query(
        collection(db, this.collectionName),
        where('status', '==', 'scheduled'),
        where('scheduledFor', '<=', now),
        orderBy('scheduledFor', 'asc')
      );

      const querySnapshot = await getDocs(q);
      const blogs: Blog[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        blogs.push({
          ...data,
          id: doc.id,
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate(),
          lastModified: data.lastModified?.toDate(),
          publishedAt: data.publishedAt?.toDate(),
          scheduledFor: data.scheduledFor?.toDate(),
          faqSection: data.faqSection || [],
          relatedKeywords: data.relatedKeywords || [],
          internalLinks: data.internalLinks || []
        } as Blog);
      });

      return blogs;
    } catch (error) {
      console.error('Error getting scheduled blogs:', error);
      throw new Error('Failed to get scheduled blogs');
    }
  }

  async updateBlogStatus(blogId: string, status: 'draft' | 'scheduled' | 'published'): Promise<void> {
    try {
      const updates: any = {
        status,
        updatedAt: Timestamp.now(),
        lastModified: Timestamp.now()
      };

      if (status === 'published') {
        updates.publishedAt = Timestamp.now();
      }

      await updateDoc(doc(db, this.collectionName, blogId), updates);

      // 🚀 Auto-notify search engines when blog is published
      if (status === 'published') {
        // Get the blog to retrieve its slug
        const blog = await this.getBlogById(blogId);
        if (blog && blog.slug) {
          console.log(`\n📢 Blog published! Notifying search engines...`);
          console.log(`   Blog: "${blog.title}"`);
          console.log(`   Slug: ${blog.slug}`);

          // Notify search engines in background (don't await to avoid blocking)
          seoNotifier.notifyBlogPublished(blog.slug).then(results => {
            console.log(`\n✅ Search engine notification complete for: ${blog.slug}`);
            results.forEach(result => {
              const icon = result.success ? '✅' : '❌';
              console.log(`   ${icon} ${result.service}: ${result.message}`);
            });
          }).catch(error => {
            console.error(`❌ Failed to notify search engines for ${blog.slug}:`, error);
          });
        }
      }
    } catch (error) {
      console.error('Error updating blog status:', error);
      throw new Error('Failed to update blog status');
    }
  }

  async publishScheduledBlogs(): Promise<string[]> {
    try {
      const blogsToPublish = await this.getScheduledBlogs();
      const publishedIds: string[] = [];
      const publishedSlugs: string[] = [];

      for (const blog of blogsToPublish) {
        await this.updateBlogStatus(blog.id, 'published');
        publishedIds.push(blog.id);
        publishedSlugs.push(blog.slug);
      }

      // 🚀 Batch notify search engines about all published blogs
      if (publishedSlugs.length > 0) {
        console.log(`\n📚 ${publishedSlugs.length} scheduled blog(s) published! Notifying search engines...`);

        // Notify search engines in background
        seoNotifier.notifyMultipleBlogs(publishedSlugs).then(results => {
          console.log(`\n✅ Search engine notification complete for ${publishedSlugs.length} blog(s)`);
          results.forEach(result => {
            const icon = result.success ? '✅' : '❌';
            console.log(`   ${icon} ${result.service}: ${result.message}`);
          });
        }).catch(error => {
          console.error(`❌ Failed to notify search engines for scheduled blogs:`, error);
        });
      }

      return publishedIds;
    } catch (error) {
      console.error('Error publishing scheduled blogs:', error);
      throw new Error('Failed to publish scheduled blogs');
    }
  }

  async incrementViews(blogId: string): Promise<void> {
    try {
      const blogRef = doc(db, this.collectionName, blogId);
      const blogDoc = await getDoc(blogRef);
      
      if (blogDoc.exists()) {
        const currentViews = blogDoc.data().views || 0;
        await updateDoc(blogRef, {
          views: currentViews + 1
        });
      }
    } catch (error) {
      console.error('Error incrementing views:', error);
    }
  }

  async deleteBlog(blogId: string): Promise<void> {
    try {
      await deleteDoc(doc(db, this.collectionName, blogId));
    } catch (error) {
      console.error('Error deleting blog:', error);
      throw new Error('Failed to delete blog');
    }
  }

  async updateBlogSEO(blogId: string, seoData: Partial<Pick<Blog, 'metaDescription' | 'focusKeyword' | 'relatedKeywords' | 'quickAnswer' | 'faqSection' | 'schemaMarkup'>>): Promise<void> {
    try {
      const updates: any = {
        ...seoData,
        updatedAt: Timestamp.now(),
        lastModified: Timestamp.now()
      };

      await updateDoc(doc(db, this.collectionName, blogId), updates);
    } catch (error) {
      console.error('Error updating blog SEO:', error);
      throw new Error('Failed to update blog SEO');
    }
  }

  async getBlogsByKeyword(keyword: string, limitCount: number = 10): Promise<Blog[]> {
    try {
      const q = query(
        collection(db, this.collectionName),
        where('status', '==', 'published'),
        where('relatedKeywords', 'array-contains', keyword),
        orderBy('publishedAt', 'desc'),
        limit(limitCount)
      );

      const querySnapshot = await getDocs(q);
      const blogs: Blog[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        blogs.push({
          ...data,
          id: doc.id,
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate(),
          lastModified: data.lastModified?.toDate(),
          publishedAt: data.publishedAt?.toDate(),
          scheduledFor: data.scheduledFor?.toDate(),
          faqSection: data.faqSection || [],
          relatedKeywords: data.relatedKeywords || [],
          internalLinks: data.internalLinks || []
        } as Blog);
      });

      return blogs;
    } catch (error) {
      console.error('Error getting blogs by keyword:', error);
      throw new Error('Failed to get blogs by keyword');
    }
  }

  async getBlogsByService(service: string, limitCount: number = 5): Promise<Blog[]> {
    try {
      const q = query(
        collection(db, this.collectionName),
        where('service', '==', service),
        where('status', '==', 'published'),
        orderBy('publishedAt', 'desc'),
        limit(limitCount)
      );

      const querySnapshot = await getDocs(q);
      const blogs: Blog[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        blogs.push({
          ...data,
          id: doc.id,
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate(),
          lastModified: data.lastModified?.toDate(),
          publishedAt: data.publishedAt?.toDate(),
          scheduledFor: data.scheduledFor?.toDate(),
          faqSection: data.faqSection || [],
          relatedKeywords: data.relatedKeywords || [],
          internalLinks: data.internalLinks || []
        } as Blog);
      });

      return blogs;
    } catch (error) {
      console.error('Error getting blogs by service:', error);
      throw new Error('Failed to get blogs by service');
    }
  }
}