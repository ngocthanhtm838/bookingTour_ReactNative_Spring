export interface TourItem {
  tourId: string;
  name: string;
  description?: string;
  priceAdult: number;
  priceChild?: number;
  durationDays?: number;
  departurePlace?: string;
  thumbnail?: string;
  images?: string[];
  isFavorite: boolean;
  categoryName?: string;
  providerName?: string;
  status?: string;
}

export interface BookingRecord {
  bookingId: string;
  tourName: string;
  departureDate: string;
  totalAmount: number;
  status: string;
}

export interface UserProfile {
  userId?: string;
  username: string;
  email: string;
  fullName?: string;
  phoneNumber?: string;
  address?: string;
  gender?: string;
  dateOfBirth?: string;
  cccdPassport?: string;
  avatarUrl?: string;
  role?: string;
  active?: boolean; // mapped from is_active
}

export interface FeedbackItem {
  customerName?: string;
  userName?: string;
  rating: number;
  comment: string;
  createdAt?: string;
}

export interface Category {
  categoryId: string;
  name: string;
  iconUrl?: string;
}

export interface CompanyInfo {
  companyName?: string;
  bankName?: string;
  bankAccountNumber?: string;
  companyLogoUrl?: string;
}
