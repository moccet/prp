'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import { servicesData } from '../src/data/servicesData'
import Fuse from 'fuse.js'

interface SearchResult {
  serviceCode: string
  serviceName: string
  optionCode: string
  optionName: string
  price: string
  description: string
  category: string
}

interface ServiceSearchModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectService: (serviceCode: string) => void
}

export default function ServiceSearchModal({ isOpen, onClose, onSelectService }: ServiceSearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  // Map service codes to categories
  const categoryMap: Record<string, string> = {
    'diagnostics-screening': 'Diagnostics',
    'blood-tests': 'Diagnostics',
    'private-gp': 'Diagnostics',
    'medical-imaging': 'Diagnostics',
    'iv-therapy': 'Treatments',
    'weight-loss': 'Treatments',
    'prp': 'Treatments',
    'facials': 'Treatments',
    'prescription-refills': 'Treatments',
    'hormone-therapy': 'Specialty',
    'adhd-autism': 'Specialty',
    'wedding-programme': 'Specialty',
    'erectile-dysfunction': 'Specialty',
    'mental-health': 'Specialty',
    'fertility-ivf': 'Specialty',
    'gut-microbiome': 'Other',
    'sleep-clinic': 'Other',
    'long-covid': 'Other',
    'executive-health': 'Other',
    'fit-to-fly': 'Other',
    'driver-medicals': 'Other',
    'free-consultation': 'Consultation'
  }

  // Build searchable data with Fuse.js
  const searchableData = useMemo(() => {
    const data: SearchResult[] = []

    Object.entries(servicesData).forEach(([serviceCode, serviceData]) => {
      serviceData.options.forEach((option) => {
        data.push({
          serviceCode,
          serviceName: serviceData.title,
          optionCode: option.code,
          optionName: option.name,
          price: option.price,
          description: option.desc || '',
          category: categoryMap[serviceCode] || 'Other'
        })
      })
    })

    return data
  }, [])

  // Initialize Fuse.js with configuration
  const fuse = useMemo(() => {
    return new Fuse(searchableData, {
      keys: [
        { name: 'optionName', weight: 2 },      // Prioritize option names
        { name: 'serviceName', weight: 1.5 },   // Then service names
        { name: 'description', weight: 1 },     // Then descriptions
        { name: 'category', weight: 0.5 }       // Finally categories
      ],
      threshold: 0.4,           // 0.4 allows moderate fuzzy matching
      distance: 100,            // Max distance for character position
      minMatchCharLength: 2,    // Minimum characters to match
      ignoreLocation: true,     // Don't care where in the string the match is
      includeScore: true        // Include match scores for debugging
    })
  }, [searchableData])

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  // Search through all services using Fuse.js
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      return
    }

    const fuseResults = fuse.search(searchQuery)
    const results = fuseResults
      .slice(0, 10) // Limit to 10 results
      .map(result => result.item)

    setSearchResults(results)
  }, [searchQuery, fuse])

  const handleSelectService = (optionCode: string) => {
    onSelectService(optionCode)
    setSearchQuery('')
    onClose()
  }

  const handleClose = () => {
    setSearchQuery('')
    onClose()
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="search-modal-backdrop"
        onClick={handleClose}
      />

      {/* Search Modal */}
      <div className="search-modal">
        <div className="search-modal-container">
          {/* Search Input */}
          <div className="search-input-wrapper">
            <svg
              className="search-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8"/>
              <path d="M21 21l-4.35-4.35"/>
            </svg>
            <input
              ref={inputRef}
              type="text"
              className="search-input"
              placeholder="Search for services, treatments, or tests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') handleClose()
              }}
            />
            <button
              className="search-close-btn"
              onClick={handleClose}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>

          {/* Search Results */}
          {searchQuery.trim() && (
            <div className="search-results">
              {searchResults.length > 0 ? (
                <>
                  <div className="search-results-header">
                    {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
                  </div>
                  {searchResults.map((result, index) => (
                    <button
                      key={`${result.serviceCode}-${result.optionCode}-${index}`}
                      className="search-result-item"
                      onClick={() => handleSelectService(result.optionCode)}
                    >
                      <div className="search-result-main">
                        <div className="search-result-title">{result.optionName}</div>
                        <div className="search-result-category">{result.category}</div>
                      </div>
                      <div className="search-result-description">{result.description}</div>
                      <div className="search-result-footer">
                        <span className="search-result-price">{result.price}</span>
                        <span className="search-result-action">
                          Book Now <span>→</span>
                        </span>
                      </div>
                    </button>
                  ))}
                </>
              ) : (
                <div className="search-no-results">
                  <div className="search-no-results-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <circle cx="11" cy="11" r="8"/>
                      <path d="M21 21l-4.35-4.35"/>
                    </svg>
                  </div>
                  <div className="search-no-results-text">No services found</div>
                  <div className="search-no-results-subtext">Try searching for treatments, tests, or health conditions</div>
                </div>
              )}
            </div>
          )}

          {/* Empty State */}
          {!searchQuery.trim() && (
            <div className="search-empty-state">
              <div className="search-empty-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="M21 21l-4.35-4.35"/>
                </svg>
              </div>
              <div className="search-empty-title">Search for services</div>
              <div className="search-empty-subtitle">
                Find blood tests, imaging, IV therapy, weight loss, and more
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .search-modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.95);
          backdrop-filter: blur(8px);
          z-index: 9998;
          animation: fadeIn 0.3s ease-out;
        }

        .search-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          padding: 0;
          overflow: hidden;
        }

        .search-modal-container {
          width: 100%;
          max-width: 100%;
          height: 100vh;
          background: white;
          animation: fadeInScale 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .search-input-wrapper {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 60px 80px 40px;
          border-bottom: 1px solid #e5e7eb;
          flex-shrink: 0;
        }

        .search-icon {
          color: #6b7280;
          flex-shrink: 0;
          width: 32px;
          height: 32px;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 48px;
          font-weight: 300;
          color: #111827;
        }

        .search-input::placeholder {
          color: #d1d5db;
          font-size: 32px;
          font-weight: 300;
        }

        .search-close-btn {
          padding: 12px;
          border: none;
          background: transparent;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          flex-shrink: 0;
          color: #6b7280;
        }

        .search-close-btn:hover {
          background: #f3f4f6;
          transform: scale(1.1);
        }

        .search-close-btn svg {
          width: 28px;
          height: 28px;
        }

        .search-results {
          flex: 1;
          overflow-y: auto;
          padding: 0 80px 80px;
        }

        .search-results-header {
          padding: 32px 0 24px;
          font-size: 14px;
          color: #6b7280;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .search-result-item {
          width: 100%;
          padding: 32px 40px;
          border: none;
          background: white;
          border: 1px solid #f3f4f6;
          border-radius: 12px;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s;
          margin-bottom: 16px;
        }

        .search-result-item:hover {
          background: #fafafa;
          border-color: #e5e7eb;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .search-result-item:active {
          transform: translateY(0);
        }

        .search-result-main {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .search-result-title {
          font-size: 24px;
          font-weight: 600;
          color: #111827;
        }

        .search-result-category {
          font-size: 11px;
          color: #6b7280;
          background: #f3f4f6;
          padding: 6px 12px;
          border-radius: 16px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .search-result-description {
          font-size: 16px;
          color: #6b7280;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .search-result-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .search-result-price {
          font-size: 20px;
          font-weight: 600;
          color: #111827;
        }

        .search-result-action {
          font-size: 16px;
          color: #3b82f6;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .search-no-results {
          padding: 120px 24px;
          text-align: center;
        }

        .search-no-results-icon {
          color: #d1d5db;
          margin-bottom: 32px;
        }

        .search-no-results-icon svg {
          width: 80px;
          height: 80px;
        }

        .search-no-results-text {
          font-size: 32px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 16px;
        }

        .search-no-results-subtext {
          font-size: 18px;
          color: #6b7280;
        }

        .search-empty-state {
          padding: 160px 24px;
          text-align: center;
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .search-empty-icon {
          color: #e5e7eb;
          margin-bottom: 40px;
        }

        .search-empty-icon svg {
          width: 120px;
          height: 120px;
        }

        .search-empty-title {
          font-size: 36px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 16px;
        }

        .search-empty-subtitle {
          font-size: 18px;
          color: #6b7280;
          line-height: 1.6;
          max-width: 500px;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @media (max-width: 768px) {
          .search-input-wrapper {
            padding: 40px 24px 24px;
          }

          .search-icon {
            width: 24px;
            height: 24px;
          }

          .search-input {
            font-size: 32px;
          }

          .search-input::placeholder {
            font-size: 20px;
          }

          .search-close-btn svg {
            width: 24px;
            height: 24px;
          }

          .search-results {
            padding: 0 24px 40px;
          }

          .search-results-header {
            padding: 24px 0 16px;
            font-size: 12px;
          }

          .search-result-item {
            padding: 24px 20px;
            margin-bottom: 12px;
          }

          .search-result-main {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }

          .search-result-title {
            font-size: 20px;
          }

          .search-result-description {
            font-size: 15px;
          }

          .search-result-price {
            font-size: 18px;
          }

          .search-result-action {
            font-size: 15px;
          }

          .search-empty-state {
            padding: 100px 24px;
          }

          .search-empty-icon svg {
            width: 80px;
            height: 80px;
          }

          .search-empty-title {
            font-size: 28px;
          }

          .search-empty-subtitle {
            font-size: 16px;
          }

          .search-no-results {
            padding: 80px 24px;
          }

          .search-no-results-icon svg {
            width: 64px;
            height: 64px;
          }

          .search-no-results-text {
            font-size: 24px;
          }

          .search-no-results-subtext {
            font-size: 16px;
          }
        }
      `}</style>
    </>
  )
}
