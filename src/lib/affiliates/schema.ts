// Affiliate Database Schema Types

export interface Affiliate {
  id: string
  email: string
  name: string
  company?: string
  website?: string
  socialMedia?: {
    instagram?: string
    twitter?: string
    linkedin?: string
    youtube?: string
    tiktok?: string
  }
  referralCode: string
  commissionRate: number // Default 10% (0.10)
  status: 'pending' | 'active' | 'suspended' | 'inactive'
  tier: 'bronze' | 'silver' | 'gold' | 'platinum'
  joinedAt: Date
  approvedAt?: Date
  lastActivityAt?: Date
  paymentDetails?: {
    method: 'bank' | 'paypal' | 'stripe'
    accountDetails: string // Encrypted
    currency: string
  }
  notes?: string
}

export interface ReferralTracking {
  id: string
  affiliateId: string
  referralCode: string
  userId?: string // User who used the referral
  ipAddress?: string
  userAgent?: string
  landingPage: string
  conversionPage?: string
  status: 'clicked' | 'registered' | 'converted' | 'expired'
  clickedAt: Date
  registeredAt?: Date
  convertedAt?: Date
  expiresAt: Date // Typically 30 days after click
}

export interface Transaction {
  id: string
  affiliateId: string
  userId: string
  orderId?: string
  service: string
  amount: number
  commissionAmount: number
  commissionRate: number
  status: 'pending' | 'approved' | 'paid' | 'cancelled' | 'refunded'
  createdAt: Date
  approvedAt?: Date
  paidAt?: Date
  payoutId?: string
  notes?: string
}

export interface Payout {
  id: string
  affiliateId: string
  amount: number
  currency: string
  transactionIds: string[]
  method: 'bank' | 'paypal' | 'stripe'
  status: 'pending' | 'processing' | 'completed' | 'failed'
  requestedAt: Date
  processedAt?: Date
  completedAt?: Date
  reference?: string
  notes?: string
}

export interface AffiliateStats {
  affiliateId: string
  totalClicks: number
  totalRegistrations: number
  totalConversions: number
  conversionRate: number
  totalRevenue: number
  totalCommission: number
  pendingCommission: number
  paidCommission: number
  averageOrderValue: number
  lifetimeValue: number
  last30DaysRevenue: number
  last30DaysCommission: number
  last30DaysConversions: number
  topServices: Array<{
    service: string
    count: number
    revenue: number
  }>
  monthlyTrends: Array<{
    month: string
    clicks: number
    conversions: number
    revenue: number
    commission: number
  }>
}

export interface AffiliateSettings {
  affiliateId: string
  emailNotifications: {
    newReferral: boolean
    conversion: boolean
    payoutProcessed: boolean
    monthlyReport: boolean
  }
  dashboardSettings: {
    defaultTimeRange: '7d' | '30d' | '90d' | '1y' | 'all'
    preferredCurrency: string
    timezone: string
  }
  marketingAssets: {
    customBanners?: string[]
    customLinks?: Array<{
      name: string
      url: string
      clicks: number
    }>
  }
  apiAccess?: {
    enabled: boolean
    apiKey?: string
    lastUsed?: Date
  }
}

// Tier benefits and requirements
export const AFFILIATE_TIERS = {
  bronze: {
    name: 'Bronze',
    minRevenue: 0,
    commissionRate: 0.10, // 10%
    benefits: [
      'Basic dashboard access',
      'Monthly payouts',
      'Email support',
      'Marketing materials'
    ]
  },
  silver: {
    name: 'Silver', 
    minRevenue: 5000, // £5,000 generated
    commissionRate: 0.12, // 12%
    benefits: [
      'Advanced analytics',
      'Bi-weekly payouts',
      'Priority support',
      'Custom referral links',
      'Exclusive promotions access'
    ]
  },
  gold: {
    name: 'Gold',
    minRevenue: 20000, // £20,000 generated
    commissionRate: 0.15, // 15%
    benefits: [
      'Real-time analytics',
      'Weekly payouts',
      'Dedicated account manager',
      'Custom marketing materials',
      'Early access to new services',
      'Quarterly bonus opportunities'
    ]
  },
  platinum: {
    name: 'Platinum',
    minRevenue: 50000, // £50,000 generated
    commissionRate: 0.20, // 20%
    benefits: [
      'Custom commission rates',
      'Daily payouts available',
      'VIP support line',
      'Co-branded campaigns',
      'Annual retreat invitation',
      'Revenue share on referred affiliates'
    ]
  }
}

// Helper functions for affiliate operations
export const generateReferralCode = (name: string): string => {
  const prefix = name.substring(0, 3).toUpperCase()
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `${prefix}${random}`
}

export const calculateTier = (totalRevenue: number): keyof typeof AFFILIATE_TIERS => {
  if (totalRevenue >= AFFILIATE_TIERS.platinum.minRevenue) return 'platinum'
  if (totalRevenue >= AFFILIATE_TIERS.gold.minRevenue) return 'gold'
  if (totalRevenue >= AFFILIATE_TIERS.silver.minRevenue) return 'silver'
  return 'bronze'
}

export const calculateCommission = (
  amount: number,
  tier: keyof typeof AFFILIATE_TIERS,
  customRate?: number
): number => {
  const rate = customRate || AFFILIATE_TIERS[tier].commissionRate
  return Number((amount * rate).toFixed(2))
}