import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useNavigate } from "@tanstack/react-router";
import { Eye, MoreVertical, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { Header } from "../components/Layout/Header";
import { AddMemberModal } from "../components/Members/AddMemberModal";
import { StatusBadge } from "../components/Members/StatusBadge";
import { useGymData } from "../hooks/useGymData";
import { MemberStatus } from "../types/gym";

const FILTERS: Array<MemberStatus | "All"> = [
  "All",
  MemberStatus.Active,
  MemberStatus.ExpiringSoon,
  MemberStatus.Expired,
  MemberStatus.Inactive,
];

interface MembersPageProps {
  initialFilter?: MemberStatus;
}

export function Members({ initialFilter }: MembersPageProps) {
  const navigate = useNavigate();
  const {
    plans,
    getFilteredMembers,
    getMemberStatus,
    getActiveAssignment,
    addMember,
    deleteMember,
    addAssignment,
  } = useGymData();
  const [filter, setFilter] = useState<MemberStatus | "All">(
    initialFilter ?? "All",
  );
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);

  const filtered = useMemo(
    () => getFilteredMembers(filter, search),
    [getFilteredMembers, filter, search],
  );

  const handleAdd = (
    member: Parameters<typeof addMember>[0],
    planId?: string,
    startDate?: string,
  ) => {
    const newMember = addMember(member);
    if (planId && startDate) {
      const plan = plans.find((p) => p.id === planId);
      if (plan) {
        const end = new Date(startDate);
        end.setMonth(end.getMonth() + plan.durationMonths);
        addAssignment({
          memberId: newMember.id,
          planId,
          startDate,
          endDate: end.toISOString().split("T")[0],
          status: "active",
          amountPaid: plan.price,
        });
      }
    }
  };

  const getPlanName = (memberId: string) => {
    const assignment = getActiveAssignment(memberId);
    if (!assignment) return "—";
    const plan = plans.find((p) => p.id === assignment.planId);
    return plan?.name ?? "—";
  };

  return (
    <div className="flex flex-col">
      <Header title="Members" search={search} onSearchChange={setSearch} />
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex gap-2 flex-wrap" data-ocid="members.filter.tab">
            {FILTERS.map((f) => (
              <button
                type="button"
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
                data-ocid={`members.filter.${f.toLowerCase().replace(/ /g, "_")}.tab`}
              >
                {f}
              </button>
            ))}
          </div>
          <Button
            onClick={() => setAddOpen(true)}
            className="bg-primary text-primary-foreground"
            data-ocid="members.add.primary_button"
          >
            <Plus size={16} className="mr-2" />
            Add Member
          </Button>
        </div>

        <div className="rounded-xl border border-border bg-card card-glow overflow-hidden">
          <Table data-ocid="members.table">
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground">Member</TableHead>
                <TableHead className="text-muted-foreground">Phone</TableHead>
                <TableHead className="text-muted-foreground">Plan</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground">Joined</TableHead>
                <TableHead className="text-muted-foreground w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-12 text-muted-foreground"
                    data-ocid="members.empty_state"
                  >
                    No members found.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((member, idx) => (
                  <motion.tr
                    key={member.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    className="border-border hover:bg-secondary/50 transition-colors"
                    data-ocid={`members.item.${idx + 1}`}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-background"
                          style={{ backgroundColor: member.avatarColor }}
                        >
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{member.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {member.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {member.phone}
                    </TableCell>
                    <TableCell className="text-sm">
                      {getPlanName(member.id)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={getMemberStatus(member.id)} />
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(member.joinDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            data-ocid={`members.dropdown_menu.${idx + 1}`}
                          >
                            <MoreVertical size={15} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="bg-card border-border"
                        >
                          <DropdownMenuItem
                            onClick={() =>
                              navigate({ to: `/members/${member.id}` })
                            }
                            data-ocid={`members.view.button.${idx + 1}`}
                          >
                            <Eye size={14} className="mr-2" /> View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => deleteMember(member.id)}
                            className="text-destructive"
                            data-ocid={`members.delete_button.${idx + 1}`}
                          >
                            <Trash2 size={14} className="mr-2" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </motion.tr>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <AddMemberModal
        open={addOpen}
        onOpenChange={setAddOpen}
        plans={plans}
        onAdd={handleAdd}
      />
    </div>
  );
}
