export interface Article {
  id: string
  category: string
  categorySlug: string
  title: string
  description: string
  image: string
  href: string
  publishedDate?: string // ISO date string for sorting
}

export type ArticleCategory = 'nutrition' | 'mental-health' | 'longevity' | 'sleep' | 'hormone' | 'fitness'
export type ArticleTopic = 'research' | 'protocols' | 'guides' | 'case-studies'