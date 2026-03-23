import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import type { Member, MembershipPlan } from "../../types/gym";

interface AddMemberModalProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  plans: MembershipPlan[];
  onAdd: (
    member: Omit<Member, "id">,
    planId?: string,
    startDate?: string,
  ) => void;
}

const AVATAR_COLORS = [
  "#4ade80",
  "#60a5fa",
  "#f97316",
  "#c084fc",
  "#f43f5e",
  "#facc15",
  "#2dd4bf",
  "#fb923c",
];

export function AddMemberModal({
  open,
  onOpenChange,
  plans,
  onAdd,
}: AddMemberModalProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "Male" as Member["gender"],
    address: "",
    notes: "",
    planId: "",
    startDate: new Date().toISOString().split("T")[0],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(form.email))
      errs.email = "Valid email required";
    if (!form.phone.trim()) errs.phone = "Phone is required";
    if (!form.age || Number(form.age) < 14 || Number(form.age) > 99)
      errs.age = "Age must be 14-99";
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    const randomColor =
      AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
    onAdd(
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        age: Number(form.age),
        gender: form.gender,
        address: form.address,
        notes: form.notes,
        joinDate: form.startDate,
        avatarColor: randomColor,
      },
      form.planId || undefined,
      form.planId ? form.startDate : undefined,
    );
    setForm({
      name: "",
      email: "",
      phone: "",
      age: "",
      gender: "Male",
      address: "",
      notes: "",
      planId: "",
      startDate: new Date().toISOString().split("T")[0],
    });
    setErrors({});
    onOpenChange(false);
  };

  const field = (
    key: string,
    value: string,
    onChange: (v: string) => void,
    placeholder: string,
    type = "text",
  ) => (
    <div className="space-y-1">
      <Label className="text-xs text-muted-foreground uppercase tracking-wide">
        {key}
      </Label>
      <Input
        type={type}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setErrors((prev) => ({ ...prev, [key.toLowerCase()]: "" }));
        }}
        placeholder={placeholder}
        className="bg-secondary border-border"
        data-ocid={`add_member.${key.toLowerCase().replace(/ /g, "_")}.input`}
      />
      {errors[key.toLowerCase()] && (
        <p
          className="text-xs text-destructive"
          data-ocid={`add_member.${key.toLowerCase().replace(/ /g, "_")}_error`}
        >
          {errors[key.toLowerCase()]}
        </p>
      )}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-lg bg-card border-border"
        data-ocid="add_member.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            Add New Member
          </DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4 py-2">
          {field(
            "Name",
            form.name,
            (v) => setForm((p) => ({ ...p, name: v })),
            "John Doe",
          )}
          {field(
            "Email",
            form.email,
            (v) => setForm((p) => ({ ...p, email: v })),
            "john@email.com",
            "email",
          )}
          {field(
            "Phone",
            form.phone,
            (v) => setForm((p) => ({ ...p, phone: v })),
            "555-0100",
          )}
          {field(
            "Age",
            form.age,
            (v) => setForm((p) => ({ ...p, age: v })),
            "25",
            "number",
          )}
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground uppercase tracking-wide">
              Gender
            </Label>
            <Select
              value={form.gender}
              onValueChange={(v) =>
                setForm((p) => ({ ...p, gender: v as Member["gender"] }))
              }
            >
              <SelectTrigger
                className="bg-secondary border-border"
                data-ocid="add_member.gender.select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground uppercase tracking-wide">
              Plan
            </Label>
            <Select
              value={form.planId}
              onValueChange={(v) => setForm((p) => ({ ...p, planId: v }))}
            >
              <SelectTrigger
                className="bg-secondary border-border"
                data-ocid="add_member.plan.select"
              >
                <SelectValue placeholder="Select plan" />
              </SelectTrigger>
              <SelectContent>
                {plans.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.name} — ${p.price}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="col-span-2 space-y-1">
            {field(
              "Address",
              form.address,
              (v) => setForm((p) => ({ ...p, address: v })),
              "123 Main St",
            )}
          </div>
          {form.planId && (
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                Start Date
              </Label>
              <Input
                type="date"
                value={form.startDate}
                onChange={(e) =>
                  setForm((p) => ({ ...p, startDate: e.target.value }))
                }
                className="bg-secondary border-border"
                data-ocid="add_member.start_date.input"
              />
            </div>
          )}
          <div className="col-span-2 space-y-1">
            <Label className="text-xs text-muted-foreground uppercase tracking-wide">
              Notes
            </Label>
            <Textarea
              value={form.notes}
              onChange={(e) =>
                setForm((p) => ({ ...p, notes: e.target.value }))
              }
              placeholder="Fitness goals, preferences..."
              className="bg-secondary border-border resize-none"
              rows={2}
              data-ocid="add_member.notes.textarea"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            data-ocid="add_member.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-primary text-primary-foreground"
            data-ocid="add_member.submit_button"
          >
            Add Member
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
