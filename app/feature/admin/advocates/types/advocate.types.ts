export type Verification = 'Verified' | 'Pending' | 'Rejected';
export type Account = 'Active' | 'Blocked';

export interface Advocate {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  bar: string;
  specialization: string;
  experience: number;
  verification: Verification;
  status: Account;
  joined: string;
  color: string;
}
