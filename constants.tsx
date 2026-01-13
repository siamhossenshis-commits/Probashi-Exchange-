import React from 'react';

export const THEME = {
  primary: '#0059b3',
  secondary: '#2ecc71',
  danger: '#e74c3c',
  warning: '#f39c12',
};

export const Icons = {
  Home: ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  ),
  Wallet: ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3" />
    </svg>
  ),
  User: ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
  ),
  Admin: ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
    </svg>
  ),
  Send: ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
    </svg>
  ),
  BKash: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#E2136E" />
      <path d="M50 25L30 45L50 65L70 45L50 25Z" fill="white" fillOpacity="0.2" />
      <path d="M50 35L40 45L50 55L60 45L50 35Z" fill="white" />
      <path d="M35 50L45 60L65 40" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Nagad: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#F47216" />
      <rect x="30" y="30" width="40" height="40" rx="10" fill="white" fillOpacity="0.2" />
      <path d="M40 50C40 44.4772 44.4772 40 50 40C55.5228 40 60 44.4772 60 50C60 55.5228 55.5228 60 50 60C44.4772 60 40 55.5228 40 50Z" fill="white" />
      <path d="M45 50L48 53L55 46" stroke="#F47216" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Binance: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="6" fill="#F3BA2F" />
      <path d="M12 5.5L14.5 8L12 10.5L9.5 8L12 5.5ZM18.5 12L16 14.5L13.5 12L16 9.5L18.5 12ZM12 18.5L9.5 16L12 13.5L14.5 16L12 18.5ZM5.5 12L8 9.5L10.5 12L8 14.5L5.5 12ZM12 11L13 12L12 13L11 12L12 11Z" fill="black" />
    </svg>
  ),
  BankAccount: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="6" fill="#0059b3" />
      <path d="M12 5L4 9V10H20V9L12 5Z" fill="white" />
      <rect x="5" y="11" width="2" height="6" rx="0.5" fill="white" fillOpacity="0.8" />
      <rect x="9" y="11" width="2" height="6" rx="0.5" fill="white" fillOpacity="0.8" />
      <rect x="13" y="11" width="2" height="6" rx="0.5" fill="white" fillOpacity="0.8" />
      <rect x="17" y="11" width="2" height="6" rx="0.5" fill="white" fillOpacity="0.8" />
      <path d="M3 18H21V20H3V18Z" fill="white" />
      <path d="M12 13.5V14.5" stroke="#0059b3" strokeWidth="1" strokeLinecap="round" />
    </svg>
  ),
  Transfer: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="6" fill="#3498db" />
      <path d="M7 10L10 7M10 7L13 10M10 7V17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 14L14 17M14 17L11 14M14 17V7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export const METHODS = [
  { name: 'bKash', Icon: Icons.BKash },
  { name: 'Nagad', Icon: Icons.Nagad },
  { name: 'Binance', Icon: Icons.Binance },
  { name: 'Bank Account', Icon: Icons.BankAccount },
];

export const getPaymentIcon = (method: string, className: string = "w-6 h-6") => {
  const normalized = method.toLowerCase();
  if (normalized.includes('bkash')) return <Icons.BKash className={className} />;
  if (normalized.includes('nagad')) return <Icons.Nagad className={className} />;
  if (normalized.includes('binance')) return <Icons.Binance className={className} />;
  if (normalized.includes('bank')) return <Icons.BankAccount className={className} />;
  if (normalized.includes('transfer') || normalized.includes('wallet')) return <Icons.Transfer className={className} />;
  return <Icons.Wallet className={className} />;
};