export type Role = 'student' | 'admin';
export type UserRole = Role;

export type TransactionType = 'buy' | 'sell' | 'rent' | 'exchange' | 'donate';

export type ProductCondition = 'New' | 'Like New' | 'Good' | 'Fair';

export type ProductCategory =
  | 'Books'
  | 'Notes'
  | 'Electronics'
  | 'Laptops'
  | 'Mobile Phones'
  | 'Hostel Furniture'
  | 'Cycles'
  | 'Calculators'
  | 'Lab Coats'
  | 'Lab Equipment'
  | 'Sports Equipment'
  | 'Musical Instruments'
  | 'Fashion'
  | 'Stationery'
  | 'Miscellaneous';

export interface User {
  id: string;
  name: string;
  email: string;
  college: string;
  department: string;
  semester: string;
  role: Role;
  isVerified: boolean;
  avatarUrl: string;
  phone?: string;
  hostelBuilding?: string;
  roomNumber?: string;
  rating: number;
  totalTransactions: number;
  joinDate: string;
  isCollegeEmailVerified?: boolean;
  collegeName?: string;
  verifiedAt?: string;
  listedCount?: number;
  wishlistIds?: string[];
}

export interface Product {
  id: string;
  title: string;
  category: ProductCategory;
  description: string;
  condition: ProductCondition;
  sellingPrice: number; // 0 if donate or exchange only
  rentPrice?: number; // per day or semester
  rentPeriod?: 'day' | 'month' | 'semester';
  transactionTypes: TransactionType[];
  exchangeTarget?: string; // what seller wants in exchange
  images: string[];
  sellerId: string;
  sellerName: string;
  sellerEmail: string;
  sellerAvatar: string;
  sellerDepartment: string;
  sellerRating: number;
  pickupLocation: string; // e.g., "Hostel Block A, Hall 3"
  isAvailable: boolean;
  isApproved: boolean; // Admin approval
  isFlaggedFraud: boolean;
  fraudReason?: string;
  aiSuggestedPrice?: {
    minPrice: number;
    maxPrice: number;
    recommendedPrice: number;
    reasoning: string;
  };
  tags: string[];
  createdAt: string;
  views: number;
  likesCount: number;
}

export interface NoteResource {
  id: string;
  title: string;
  subject: string;
  branch: string;
  semester: string;
  description: string;
  isPremium: boolean;
  price: number; // 0 if free
  authorName: string;
  authorDepartment: string;
  rating: number;
  downloadsCount: number;
  fileType: 'PDF' | 'PPT' | 'ZIP' | 'DOCX';
  fileSize: string;
  previewPages: number;
  isApproved: boolean;
  createdAt: string;
}

export interface Internship {
  id: string;
  title: string;
  companyName: string;
  companyLogo: string;
  type: 'Internship' | 'Campus Ambassador' | 'Workshop' | 'Hackathon' | 'Training';
  location: 'Remote' | 'On-Campus' | 'Hybrid';
  stipend: string;
  duration: string;
  deadline: string;
  skillsRequired: string[];
  description: string;
  applyLink?: string;
  applicantsCount: number;
  postedAt: string;
  isApproved: boolean;
}

export interface CampusEvent {
  id: string;
  title: string;
  organizer: string;
  category: 'Tech Fest' | 'Cultural' | 'Hackathon' | 'Workshop' | 'Sports' | 'Seminar';
  date: string;
  time: string;
  venue: string;
  bannerImage: string;
  description: string;
  registrationFee: number;
  registeredCount: number;
  maxCapacity: number;
  contactEmail: string;
}

export interface LostFoundItem {
  id: string;
  type: 'Lost' | 'Found';
  title: string;
  category: string;
  description: string;
  location: string;
  date: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  imageUrl?: string;
  status: 'Open' | 'Resolved';
  createdAt: string;
}

export interface RoommateProfile {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  department: string;
  semester: string;
  hostelPreference: string;
  budgetRange: string;
  sleepSchedule: 'Early Bird' | 'Night Owl' | 'Flexible';
  studyHabits: 'Quiet / Library' | 'Group Study' | 'Music while studying';
  cleanliness: 'Neat Freak' | 'Moderate' | 'Casual';
  foodPreference: 'Veg' | 'Non-Veg' | 'Eggetarian' | 'Vegan';
  smokingPreference: 'Non-Smoker' | 'Occasional';
  bio: string;
  lookingForRoomIn: string;
  matchScore?: number;
}

export interface TeammateProfile {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  branch: string;
  semester: string;
  skills: string[];
  preferredTechStack: string[];
  availableHoursPerWeek: number;
  hackathonExperience: 'Beginner' | 'Intermediate' | 'Pro / Winner';
  projectGoal: string; // e.g., "AI Hackathon", "Final Year Capstone"
  lookingForRole: string; // e.g. "Frontend", "ML Engineer", "UI/UX Designer"
  bio: string;
  matchScore?: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  receiverId?: string;
  productId?: string;
  text: string;
  attachmentUrl?: string;
  timestamp: string;
  isRead?: boolean;
}

export interface ChatThread {
  id: string;
  participant1Id: string;
  participant1Name: string;
  participant1Avatar: string;
  participant2Id: string;
  participant2Name: string;
  participant2Avatar: string;
  itemTitle?: string;
  lastMessage: string;
  unreadCount: number;
  messages: Array<{
    id: string;
    senderId: string;
    senderName: string;
    text: string;
    timestamp: string;
  }>;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'price_drop' | 'chat' | 'order' | 'internship' | 'event' | 'admin';
  timestamp: string;
  isRead: boolean;
  link?: string;
}

export interface StudentVerificationRequest {
  id: string;
  studentName: string;
  email: string;
  collegeIdNumber: string;
  department: string;
  semester: string;
  idCardImageUrl: string;
  submittedAt: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}
