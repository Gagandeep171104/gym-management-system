import { useCallback, useEffect, useState } from "react";
import {
  sampleAssignments,
  sampleMembers,
  samplePlans,
} from "../data/sampleData";
import type {
  DashboardStats,
  Member,
  MembershipAssignment,
  MembershipPlan,
  MonthlyRevenue,
  PlanDistribution,
} from "../types/gym";
import { MemberStatus } from "../types/gym";

const STORAGE_KEYS = {
  members: "gym_members",
  plans: "gym_plans",
  assignments: "gym_assignments",
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data));
}

export function useGymData() {
  const [members, setMembers] = useState<Member[]>(() =>
    loadFromStorage(STORAGE_KEYS.members, sampleMembers),
  );
  const [plans, setPlans] = useState<MembershipPlan[]>(() =>
    loadFromStorage(STORAGE_KEYS.plans, samplePlans),
  );
  const [assignments, setAssignments] = useState<MembershipAssignment[]>(() =>
    loadFromStorage(STORAGE_KEYS.assignments, sampleAssignments),
  );

  useEffect(() => saveToStorage(STORAGE_KEYS.members, members), [members]);
  useEffect(() => saveToStorage(STORAGE_KEYS.plans, plans), [plans]);
  useEffect(
    () => saveToStorage(STORAGE_KEYS.assignments, assignments),
    [assignments],
  );

  const getMemberStatus = useCallback(
    (memberId: string): MemberStatus => {
      const now = new Date();
      const activeAssignment = assignments.find(
        (a) => a.memberId === memberId && a.status === "active",
      );
      if (!activeAssignment) return MemberStatus.Inactive;
      const endDate = new Date(activeAssignment.endDate);
      if (endDate < now) return MemberStatus.Expired;
      const daysLeft =
        (endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
      if (daysLeft <= 7) return MemberStatus.ExpiringSoon;
      return MemberStatus.Active;
    },
    [assignments],
  );

  const getActiveAssignment = useCallback(
    (memberId: string): MembershipAssignment | undefined => {
      const now = new Date();
      return assignments.find(
        (a) =>
          a.memberId === memberId &&
          a.status === "active" &&
          new Date(a.endDate) >= now,
      );
    },
    [assignments],
  );

  const getMemberAssignments = useCallback(
    (memberId: string): MembershipAssignment[] =>
      assignments.filter((a) => a.memberId === memberId),
    [assignments],
  );

  const getFilteredMembers = useCallback(
    (filter: MemberStatus | "All", search = "") => {
      return members.filter((m) => {
        const status = getMemberStatus(m.id);
        const matchesFilter = filter === "All" || status === filter;
        const searchLower = search.toLowerCase();
        const matchesSearch =
          !search ||
          m.name.toLowerCase().includes(searchLower) ||
          m.email.toLowerCase().includes(searchLower) ||
          m.phone.includes(search);
        return matchesFilter && matchesSearch;
      });
    },
    [members, getMemberStatus],
  );

  const getDashboardStats = useCallback((): DashboardStats => {
    const statusCounts = members.reduce(
      (acc, m) => {
        const status = getMemberStatus(m.id);
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    const totalRevenue = assignments.reduce((sum, a) => sum + a.amountPaid, 0);

    // Build monthly revenue for last 6 months
    const monthlyRevenue: MonthlyRevenue[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const monthStr = d.toLocaleString("default", { month: "short" });
      const year = d.getFullYear();
      const month = d.getMonth();
      const revenue = assignments
        .filter((a) => {
          const startDate = new Date(a.startDate);
          return (
            startDate.getFullYear() === year && startDate.getMonth() === month
          );
        })
        .reduce((sum, a) => sum + a.amountPaid, 0);
      const newMembers = members.filter((m) => {
        const joinDate = new Date(m.joinDate);
        return joinDate.getFullYear() === year && joinDate.getMonth() === month;
      }).length;
      monthlyRevenue.push({ month: monthStr, revenue, newMembers });
    }

    // Plan distribution
    const planCounts: Record<string, number> = {};
    for (const a of assignments.filter((a) => a.status === "active")) {
      planCounts[a.planId] = (planCounts[a.planId] || 0) + 1;
    }
    const planColors = ["#4ade80", "#60a5fa", "#f97316", "#c084fc"];
    const planDistribution: PlanDistribution[] = plans.map((p, idx) => ({
      name: p.name,
      value: planCounts[p.id] || 0,
      color: planColors[idx % planColors.length],
    }));

    return {
      totalMembers: members.length,
      activeMembers: statusCounts[MemberStatus.Active] || 0,
      expiringSoon: statusCounts[MemberStatus.ExpiringSoon] || 0,
      expiredMembers: statusCounts[MemberStatus.Expired] || 0,
      inactiveMembers: statusCounts[MemberStatus.Inactive] || 0,
      totalRevenue,
      monthlyRevenue,
      planDistribution,
    };
  }, [members, assignments, plans, getMemberStatus]);

  const addMember = useCallback((member: Omit<Member, "id">) => {
    const newMember: Member = { ...member, id: `m-${Date.now()}` };
    setMembers((prev) => [...prev, newMember]);
    return newMember;
  }, []);

  const updateMember = useCallback((id: string, updates: Partial<Member>) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    );
  }, []);

  const deleteMember = useCallback((id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
    setAssignments((prev) => prev.filter((a) => a.memberId !== id));
  }, []);

  const addPlan = useCallback((plan: Omit<MembershipPlan, "id">) => {
    const newPlan: MembershipPlan = { ...plan, id: `plan-${Date.now()}` };
    setPlans((prev) => [...prev, newPlan]);
    return newPlan;
  }, []);

  const updatePlan = useCallback(
    (id: string, updates: Partial<MembershipPlan>) => {
      setPlans((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...updates } : p)),
      );
    },
    [],
  );

  const deletePlan = useCallback((id: string) => {
    setPlans((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addAssignment = useCallback(
    (assignment: Omit<MembershipAssignment, "id">) => {
      setAssignments((prev) =>
        prev.map((a) =>
          a.memberId === assignment.memberId && a.status === "active"
            ? { ...a, status: "cancelled" as const }
            : a,
        ),
      );
      const newAssignment: MembershipAssignment = {
        ...assignment,
        id: `a-${Date.now()}`,
      };
      setAssignments((prev) => [...prev, newAssignment]);
      return newAssignment;
    },
    [],
  );

  const cancelAssignment = useCallback((id: string) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: "cancelled" as const } : a,
      ),
    );
  }, []);

  return {
    members,
    plans,
    assignments,
    getMemberStatus,
    getActiveAssignment,
    getMemberAssignments,
    getFilteredMembers,
    getDashboardStats,
    addMember,
    updateMember,
    deleteMember,
    addPlan,
    updatePlan,
    deletePlan,
    addAssignment,
    cancelAssignment,
  };
}
