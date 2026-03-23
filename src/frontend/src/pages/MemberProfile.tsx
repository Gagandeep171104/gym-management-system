import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  FileText,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";
import { Header } from "../components/Layout/Header";
import { StatusBadge } from "../components/Members/StatusBadge";
import { useGymData } from "../hooks/useGymData";

export function MemberProfile() {
  const { memberId } = useParams({ from: "/members/$memberId" });
  const navigate = useNavigate();
  const {
    members,
    plans,
    getMemberStatus,
    getActiveAssignment,
    getMemberAssignments,
  } = useGymData();

  const member = useMemo(
    () => members.find((m) => m.id === memberId),
    [members, memberId],
  );
  const activeAssignment = useMemo(
    () => (member ? getActiveAssignment(member.id) : undefined),
    [member, getActiveAssignment],
  );
  const allAssignments = useMemo(
    () => (member ? getMemberAssignments(member.id) : []),
    [member, getMemberAssignments],
  );

  if (!member) {
    return (
      <div className="flex flex-col">
        <Header title="Member Profile" />
        <div className="p-6 text-center text-muted-foreground">
          Member not found.
        </div>
      </div>
    );
  }

  const activePlan = activeAssignment
    ? plans.find((p) => p.id === activeAssignment.planId)
    : undefined;
  const status = getMemberStatus(member.id);

  const daysLeft = activeAssignment
    ? Math.max(
        0,
        Math.ceil(
          (new Date(activeAssignment.endDate).getTime() - Date.now()) /
            86400000,
        ),
      )
    : 0;

  return (
    <div className="flex flex-col">
      <Header title="Member Profile" />
      <div className="p-6 space-y-6">
        <Button
          variant="ghost"
          onClick={() => navigate({ to: "/members" })}
          className="gap-2 text-muted-foreground hover:text-foreground"
          data-ocid="member_profile.back.button"
        >
          <ArrowLeft size={16} /> Back to Members
        </Button>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="bg-card border-border card-glow">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold text-background mb-4"
                    style={{ backgroundColor: member.avatarColor }}
                  >
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <h2 className="font-display text-xl font-bold">
                    {member.name}
                  </h2>
                  <StatusBadge status={status} className="mt-2" />
                  <div className="mt-4 w-full space-y-3 text-left">
                    <div className="flex items-center gap-3 text-sm">
                      <Mail size={14} className="text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {member.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Phone size={14} className="text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {member.phone}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <MapPin size={14} className="text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {member.address || "—"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Calendar size={14} className="text-muted-foreground" />
                      <span className="text-muted-foreground">
                        Joined {new Date(member.joinDate).toLocaleDateString()}
                      </span>
                    </div>
                    {member.notes && (
                      <div className="flex items-start gap-3 text-sm">
                        <FileText
                          size={14}
                          className="text-muted-foreground mt-0.5"
                        />
                        <span className="text-muted-foreground">
                          {member.notes}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main content */}
          <motion.div
            className="space-y-6 lg:col-span-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {/* Current Membership */}
            <Card className="bg-card border-border card-glow">
              <CardHeader>
                <CardTitle className="font-display text-base">
                  Current Membership
                </CardTitle>
              </CardHeader>
              <CardContent>
                {activePlan && activeAssignment ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-lg font-display font-bold text-primary">
                          {activePlan.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ${activePlan.price} / {activePlan.durationMonths}{" "}
                          month(s)
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">{daysLeft}</p>
                        <p className="text-xs text-muted-foreground">
                          days left
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="rounded-lg bg-secondary p-3">
                        <p className="text-xs text-muted-foreground">
                          Start Date
                        </p>
                        <p className="font-medium">
                          {new Date(
                            activeAssignment.startDate,
                          ).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="rounded-lg bg-secondary p-3">
                        <p className="text-xs text-muted-foreground">
                          End Date
                        </p>
                        <p className="font-medium">
                          {new Date(
                            activeAssignment.endDate,
                          ).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="rounded-lg bg-secondary p-3">
                      <p className="text-xs text-muted-foreground mb-2">
                        Features
                      </p>
                      <ul className="space-y-1">
                        {activePlan.features.map((f) => (
                          <li
                            key={f}
                            className="text-sm flex items-center gap-2"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">
                    No active membership.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Membership History */}
            <Card className="bg-card border-border card-glow">
              <CardHeader>
                <CardTitle className="font-display text-base">
                  Membership History
                </CardTitle>
              </CardHeader>
              <CardContent>
                {allAssignments.length === 0 ? (
                  <p className="text-muted-foreground text-sm">
                    No history available.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {allAssignments.map((a) => {
                      const plan = plans.find((p) => p.id === a.planId);
                      return (
                        <div
                          key={a.id}
                          className="flex items-center justify-between rounded-lg bg-secondary p-3 text-sm"
                        >
                          <div>
                            <p className="font-medium">
                              {plan?.name ?? "Unknown Plan"}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(a.startDate).toLocaleDateString()} →{" "}
                              {new Date(a.endDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-primary">
                              ${a.amountPaid}
                            </p>
                            <span
                              className={`text-xs ${
                                a.status === "active"
                                  ? "text-primary"
                                  : a.status === "expired"
                                    ? "text-red-400"
                                    : "text-muted-foreground"
                              }`}
                            >
                              {a.status}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
