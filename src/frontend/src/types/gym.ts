export enum MemberStatus {
  Active = "Active",
  Expired = "Expired",
  ExpiringSoon = "Expiring Soon",
  Inactive = "Inactive",
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  address: string;
  notes: string;
  joinDate: string; // ISO date string
  avatarColor: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  durationMonths: number;
  price: number;
  description: string;
  features: string[];
}

export interface MembershipAssignment {
  id: string;
  memberId: string;
  planId: string;
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  status: "active" | "cancelled" | "expired";
  amountPaid: number;
}

export interface DashboardStats {
  totalMembers: number;
  activeMembers: number;
  expiringSoon: number;
  expiredMembers: number;
  inactiveMembers: number;
  totalRevenue: number;
  monthlyRevenue: MonthlyRevenue[];
  planDistribution: PlanDistribution[];
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
  newMembers: number;
}

export interface PlanDistribution {
  name: string;
  value: number;
  color: string;
}
