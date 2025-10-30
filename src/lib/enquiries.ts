import { db } from '@/lib/firebase';
import { collection, doc, setDoc, Timestamp } from 'firebase/firestore';

export interface EnquiryData {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string;
  serviceOfInterest: string;
  message?: string;
  preferredContactMethod?: string;
  howDidYouHear?: string;
  createdAt: Timestamp;
  status: 'new' | 'contacted' | 'converted' | 'closed';
  followedUp: boolean;
}

/**
 * Save a new enquiry to Firestore
 */
export async function saveEnquiry(data: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string;
  serviceOfInterest: string;
  message?: string;
  preferredContactMethod?: string;
  howDidYouHear?: string;
}) {
  try {
    // Generate a unique ID
    const sanitizedEmail = data.email.replace(/[@.]/g, '_');
    const uniqueId = `${sanitizedEmail}_${Date.now()}`;
    const enquiryRef = doc(db, 'enquiries', uniqueId);

    // Build the document
    const enquiryData: any = {
      id: uniqueId,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      serviceOfInterest: data.serviceOfInterest,
      createdAt: Timestamp.now(),
      status: 'new',
      followedUp: false
    };

    // Add optional fields if provided
    if (data.company) {
      enquiryData.company = data.company;
    }
    if (data.message) {
      enquiryData.message = data.message;
    }
    if (data.preferredContactMethod) {
      enquiryData.preferredContactMethod = data.preferredContactMethod;
    }
    if (data.howDidYouHear) {
      enquiryData.howDidYouHear = data.howDidYouHear;
    }

    await setDoc(enquiryRef, enquiryData);

    console.log('Enquiry saved:', uniqueId);
    return { ...enquiryData, id: uniqueId };
  } catch (error) {
    console.error('Error saving enquiry:', error);
    throw error;
  }
}
