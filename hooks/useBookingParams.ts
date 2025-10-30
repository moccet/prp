'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export interface BookingParams {
  // Service selection
  service?: string
  treatment?: string

  // Custom package
  package?: string
  packageTitle?: string
  packagePrice?: string

  // Personal details
  fullName?: string
  email?: string
  phone?: string
  dob?: string
  gender?: string
  addressLine1?: string
  addressLine2?: string
  city?: string
  postalCode?: string
  country?: string

  // Health information
  allergies?: string
  medications?: string
  conditions?: string

  // Appointment
  appointmentDate?: string
  appointmentTime?: string

  // Marketing
  marketing?: boolean

  // Auto-open booking panel
  openBooking?: boolean
}

export function useBookingParams(): BookingParams {
  const searchParams = useSearchParams()
  const [params, setParams] = useState<BookingParams>({})

  useEffect(() => {
    const bookingParams: BookingParams = {}
    
    // Parse all URL parameters
    searchParams.forEach((value, key) => {
      if (key === 'marketing' || key === 'openBooking') {
        bookingParams[key] = value === 'true'
      } else if (key in bookingParams ||
                 ['service', 'treatment', 'package', 'packageTitle', 'packagePrice',
                  'fullName', 'email', 'phone', 'dob',
                  'gender', 'addressLine1', 'addressLine2', 'city', 'postalCode',
                  'country', 'allergies', 'medications', 'conditions',
                  'appointmentDate', 'appointmentTime'].includes(key)) {
        (bookingParams as any)[key] = decodeURIComponent(value)
      }
    })
    
    setParams(bookingParams)
  }, [searchParams])

  return params
}