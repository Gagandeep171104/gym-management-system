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
import { Textarea } from "@/components/ui/textarea";
import { Check, Edit2, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Header } from "../components/Layout/Header";
import { useGymData } from "../hooks/useGymData";
import type { MembershipPlan } from "../types/gym";

type PlanForm = Omit<MembershipPlan, "id"> & { featuresText: string };

const defaultForm = (): PlanForm => ({
  name: "",
  durationMonths: 1,
  price: 0,
  description: "",
  features: [],
  featuresText: "",
});

export function Plans() {
  const { plans, addPlan, updatePlan, deletePlan } = useGymData();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PlanForm>(defaultForm());

  const openAdd = () => {
    setEditingId(null);
    setForm(defaultForm());
    setDialogOpen(true);
  };

  const openEdit = (plan: MembershipPlan) => {
    setEditingId(plan.id);
    setForm({ ...plan, featuresText: plan.features.join("\n") });
    setDialogOpen(true);
  };

  const handleSave = () => {
    const planData: Omit<MembershipPlan, "id"> = {
      name: form.name,
      durationMonths: Number(form.durationMonths),
      price: Number(form.price),
      description: form.description,
      features: form.featuresText.split("\n").filter((f) => f.trim()),
    };
    if (editingId) updatePlan(editingId, planData);
    else addPlan(planData);
    setDialogOpen(false);
  };

  const PLAN_COLORS = [
    "from-primary/20 to-primary/5",
    "from-blue-500/20 to-blue-500/5",
    "from-purple-500/20 to-purple-500/5",
    "from-orange-500/20 to-orange-500/5",
  ];

  return (
    <div className="flex flex-col">
      <Header title="Membership Plans" />
      <div className="p-6 space-y-6">
        <div className="flex justify-end">
          <Button
            onClick={openAdd}
            className="bg-primary text-primary-foreground"
            data-ocid="plans.add.primary_button"
          >
            <Plus size={16} className="mr-2" /> New Plan
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              data-ocid={`plans.item.${idx + 1}`}
            >
              <div
                className={`relative rounded-xl border border-border bg-gradient-to-b ${PLAN_COLORS[idx % PLAN_COLORS.length]} p-6 card-glow`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {plan.durationMonths} month(s)
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => openEdit(plan)}
                      data-ocid={`plans.edit_button.${idx + 1}`}
                    >
                      <Edit2 size={13} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive hover:text-destructive"
                      onClick={() => deletePlan(plan.id)}
                      data-ocid={`plans.delete_button.${idx + 1}`}
                    >
                      <Trash2 size={13} />
                    </Button>
                  </div>
                </div>

                <div className="mb-4">
                  <span className="text-3xl font-display font-bold text-primary">
                    ₹{plan.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-muted-foreground text-sm">
                    {" "}
                    / {plan.durationMonths}mo
                  </span>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  {plan.description}
                </p>

                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check size={13} className="text-primary flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="bg-card border-border"
          data-ocid="plans.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">
              {editingId ? "Edit Plan" : "New Plan"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                Plan Name
              </Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
                className="bg-secondary border-border"
                data-ocid="plans.name.input"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                  Duration (months)
                </Label>
                <Input
                  type="number"
                  value={form.durationMonths}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      durationMonths: Number(e.target.value),
                    }))
                  }
                  className="bg-secondary border-border"
                  data-ocid="plans.duration.input"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                  Price (₹)
                </Label>
                <Input
                  type="number"
                  value={form.price}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, price: Number(e.target.value) }))
                  }
                  className="bg-secondary border-border"
                  data-ocid="plans.price.input"
                />
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                Description
              </Label>
              <Input
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                className="bg-secondary border-border"
                data-ocid="plans.description.input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                Features (one per line)
              </Label>
              <Textarea
                value={form.featuresText}
                onChange={(e) =>
                  setForm((p) => ({ ...p, featuresText: e.target.value }))
                }
                className="bg-secondary border-border resize-none"
                rows={4}
                data-ocid="plans.features.textarea"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="plans.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="bg-primary text-primary-foreground"
              data-ocid="plans.save_button"
            >
              Save Plan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
