/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Appointment {
  id: string;
  patientName: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  condition: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
  urgency: 'routine' | 'urgent' | 'emergency';
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: 'Liver Health' | 'Endoscopy' | 'Acidity & GERD' | 'IBD & IBS' | 'Nutrition' | 'General';
  image: string;
  readTime: string;
  publishedAt: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  views: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'clinic' | 'equipment' | 'certificates' | 'events';
  image: string;
  description?: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  conditionTreated: string;
  rating: number;
  text: string;
  date: string;
  isVerified: boolean;
  avatarLetter: string;
  approved: boolean;
}

export interface DoctorProfile {
  name: string;
  title: string;
  specialty: string;
  experience: string;
  qualifications: string[];
  bio: string;
  achievements: string[];
  timings: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  contact: {
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    mapIframeUrl: string;
  };
}

export interface ClinicNotification {
  id: string;
  title: string;
  message: string;
  type: 'appointment' | 'contact' | 'system';
  read: boolean;
  createdAt: string;
}

export interface ClinicAnalytics {
  totalAppointments: number;
  pendingAppointments: number;
  completedAppointments: number;
  totalViews: number;
  monthlyTrends: {
    month: string;
    appointments: number;
    patientQueries: number;
  }[];
  conditionBreakdown: {
    name: string;
    value: number;
  }[];
  acquisitionChannels: {
    name: string;
    value: number;
    color: string;
  }[];
}

export interface SeoSettings {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  ogImage: string;
}
