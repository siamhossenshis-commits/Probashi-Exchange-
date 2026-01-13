
export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export enum KYCStatus {
  UNSUBMITTED = 'UNSUBMITTED',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum TransactionType {
  ADD_MONEY = 'ADD_MONEY',
  WITHDRAW = 'WITHDRAW',
  SEND_MONEY = 'SEND_MONEY'
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  balance: number;
  kycStatus: KYCStatus;
  isBlocked: boolean;
  nidFront?: string;
  nidBack?: string;
  profilePhoto?: string;
  referralCode: string;
  referredBy?: string;
  referralPercentage: number;
  totalReferralEarnings: number; // Cumulative commission earned
  firstTxBonusClaimed: boolean;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  userName: string;
  recipientId?: string; // For SEND_MONEY
  recipientName?: string; // For SEND_MONEY
  type: TransactionType;
  method: string;
  amount: number;
  status: TransactionStatus;
  accountNumber: string;
  transactionId?: string;
  timestamp: string;
  note?: string;
}

export interface PaymentDetail {
  label: string; // e.g., "Personal", "Agent", "Email"
  value: string; // e.g., "017XXXXXXXX"
}

export interface AppSettings {
  appName: string;
  logoUrl: string;
  fbLink: string;
  tgLink: string;
  waLink: string;
  methodDetails: Record<string, PaymentDetail[]>;
  serviceIcons: Record<string, string>;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  type: 'email' | 'alert';
}
