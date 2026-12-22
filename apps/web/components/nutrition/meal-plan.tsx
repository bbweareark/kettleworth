"use client";
import { dayMonth } from "@/lib/format";
import { useMemo, useState } from "react";
import { RefreshCw, Repeat, ShoppingBasket } from "lucide-react";
import type { WeeklyMealPlan, NutritionTargets, MealSlot, RecipeMacros } from "@kettleworth/types";
import { Badge, Button, Card, CardContent, Chip, ChipGroup, Progress, Sheet, SheetContent, toast, cn } from "@kettleworth/ui";
import { useClientValue } from "@/lib/use-client-value";

type Recipe = { id: string; name: string; description: string; prepMinutes: number; steps: string[]; ingredients: { name: string; quantity: number; unit: string }[]; macros: RecipeMacros; tags: string[] };
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SLOT_ORDER: MealSlot[] = ["breakfast", "pre_workout", "lunch", "post_workout", "snack", "dinner"];

export function MealPlanView({ initial, recipes, targets }: { initial: { weekStartsOn: string; plan: WeeklyMealPlan; coachNote: string | null }; recipes: Record<string, Recipe>; targets: NutritionTargets }) {
  const [state, setState] = useState(initial);
  const [day, setDay] = useState(useClientValue(() => Math.min(6, (new Date().getDay() + 6) % 7), 0));
  const [open, setOpen] = useState<Recipe | null>(null);
  const [swap, setSwap] = useState<{ day: number; slot: MealSlot } | null>(null);
  const [grocery, setGrocery] = useState(false);
  const [busy, setBusy] = useState(false);
  const items = useMemo(() => state.plan.items.filter((i) => i.day === day).sort((a, b) => SLOT_ORDER.indexOf(a.slot) - SLOT_ORDER.indexOf(b.slot)), [state, day]);
  const tot = state.plan.dailyTotals[day]!;
  /*
   * The plan is built once a week. This used to send `force: true`, which rebuilt it on
   * demand and billed a generation every press; that is gone, so the button now fetches the
   * plan this week already has. The copy says that rather than claiming a new week was
   * planned, because a button that reports work it did not do is worse than no button.
   */
  async function refresh() { setBusy(true); const r = await fetch("/api/nutrition/mealplan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ weekStartsOn: state.weekStartsOn }) }); setBusy(false); if (!r.ok) return toast.error("Couldn't load the plan"); setState(await r.json()); toast.success("Your plan for this week"); }
  return (
    <Card><CardContent className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-display text-lg">This week&apos;s meals</h2><p className="text-xs text-fg-subtle">Week of {dayMonth(state.weekStartsOn)} · est. £{state.plan.estimatedWeeklyCost.toFixed(2)} groceries</p></div><div className="flex gap-2"><Button variant="secondary" size="sm" onClick={() => setGrocery(true)}><ShoppingBasket /> Grocery list</Button><Button variant="ghost" size="sm" onClick={refresh} loading={busy}><RefreshCw /> Refresh</Button></div></div>
      {state.coachNote ? <details className="text-sm text-fg-muted"><summary className="cursor-pointer text-xs  text-fg-subtle">Coach note</summary><p className="mt-2">{state.coachNote}</p></details> : null}
      <ChipGroup role="tablist">{DAYS.map((d, i) => <Chip key={d} role="tab" aria-selected={day === i} selected={day === i} onClick={() => setDay(i)} className="h-8 px-3 text-xs">{d}</Chip>)}</ChipGroup>
      <div className="grid gap-3 sm:grid-cols-4"><MacroBar label="kcal" value={tot.calories} target={targets.calories} /><MacroBar label="protein" value={tot.proteinG} target={targets.proteinG} unit="g" /><MacroBar label="carbs" value={tot.carbsG} target={targets.carbsG} unit="g" /><MacroBar label="fat" value={tot.fatG} target={targets.fatG} unit="g" /></div>
      <ul className="space-y-2">{items.map((it) => { const r = recipes[it.recipeId]; if (!r) return null; return (
        <li key={`${it.day}-${it.slot}-${it.recipeId}`} className="flex items-center gap-4 border-b border-rule py-3 last:border-0">
          <span className={cn("size-10 shrink-0 ", { breakfast: "bg-amber/40", lunch: "bg-sky/40", dinner: "bg-volt/40", snack: "bg-fg/40", pre_workout: "bg-fg/30", post_workout: "bg-volt/30" }[it.slot])} aria-hidden />
          <div className="min-w-0 flex-1"><div className="text-2xs  text-fg-subtle">{it.slot.replace(/_/g, " ")}{it.servings !== 1 ? ` · ${it.servings}×` : ""}</div><button type="button" onClick={() => setOpen(r)} className="block max-w-full truncate text-left text-base font-medium hover:text-volt">{r.name}</button></div>
          <div className="text-right"><div className="font-display text-xl tabular tracking-tighter">{it.macros.calories}</div><div className="text-2xs  text-fg-subtle">{it.macros.proteinG}P · {r.prepMinutes}m</div></div>
          <Button size="icon-sm" variant="ghost" aria-label={`Swap ${r.name}`} onClick={() => setSwap({ day: it.day, slot: it.slot })}><Repeat /></Button>
        </li>); })}</ul>
      <details><summary className="cursor-pointer text-sm text-fg-muted">Why this plan?</summary><ul className="mt-2 space-y-1 text-sm text-fg-muted">{state.plan.rationale.map((r) => <li key={r}>{r}</li>)}</ul></details>
      <Sheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}><SheetContent title={open?.name ?? ""} description={open?.description}>{open && (<div className="space-y-4 text-sm"><div className="flex flex-wrap gap-1.5">{open.tags.map((t) => <Badge key={t} tone="outline">{t.replace(/_/g, " ")}</Badge>)}<Badge tone="outline">{open.macros.calories} kcal</Badge><Badge tone="outline"><span className="flex gap-2"><span>{open.macros.proteinG}P</span><span>{open.macros.carbsG}C</span><span>{open.macros.fatG}F</span></span></Badge></div><div><div className="eyebrow mb-1">Ingredients (per serving)</div><ul className="space-y-1 text-fg-muted">{open.ingredients.map((i) => <li key={i.name}>{i.quantity} {i.unit} {i.name}</li>)}</ul></div><div><div className="eyebrow mb-1">Method</div><ol className="list-decimal space-y-1 pl-5 text-fg-muted">{open.steps.map((s, i) => <li key={i}>{s}</li>)}</ol></div></div>)}</SheetContent></Sheet>
      <Sheet open={!!swap} onOpenChange={(o) => !o && setSwap(null)}><SheetContent title="Swap meal" description="Options that fit your diet, allergies, budget and cooking time.">{swap && <SwapList slot={swap.slot} onPick={async (id) => { const r = await fetch("/api/nutrition/swap", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ weekStartsOn: state.weekStartsOn, day: swap.day, slot: swap.slot, toRecipeId: id }) }); if (!r.ok) return toast.error("Couldn't swap"); const plan: WeeklyMealPlan = await r.json(); setState((s) => ({ ...s, plan })); setSwap(null); }} />}</SheetContent></Sheet>
      <Sheet open={grocery} onOpenChange={setGrocery}><SheetContent title="Grocery list" description={`Everything for the week · est. £${state.plan.estimatedWeeklyCost.toFixed(2)}`}><GroceryList lines={state.plan.grocery} /></SheetContent></Sheet>
    </CardContent></Card>
  );
}
function MacroBar({ label, value, target, unit = "" }: { label: string; value: number; target: number; unit?: string }) {
  const pct = target ? (value / target) * 100 : 0;
  return (<div><div className="mb-1 flex justify-between text-xs"><span className="capitalize text-fg-subtle">{label}</span><span className="tabular">{value}{unit} <span className="text-fg-subtle">/ {target}{unit}</span></span></div><Progress value={Math.min(100, pct)} tone={pct > 110 ? "amber" : pct < 85 ? "amber" : "signal"} /></div>);
}
function SwapList({ slot, onPick }: { slot: MealSlot; onPick: (id: string) => void }) {
  const [list, setList] = useState<{ id: string; name: string; prepMinutes: number; macros: RecipeMacros }[] | null>(null);
  useMemo(() => { fetch(`/api/nutrition/recipes?slot=${slot}`).then((r) => r.json()).then(setList).catch(() => setList([])); }, [slot]);
  if (!list) return <p className="text-sm text-fg-subtle">Loading…</p>;
  return <ul className="space-y-2">{list.map((r) => <li key={r.id}><button type="button" onClick={() => onPick(r.id)} className="flex w-full items-center justify-between rounded-md border border-rule p-3.5 text-left transition-colors hover:border-rule-strong"><span><span className="block font-medium">{r.name}</span><span className="flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-fg-subtle"><span>{r.macros.calories} kcal</span><span>{r.macros.proteinG} g protein</span><span>{r.prepMinutes} min</span></span></span></button></li>)}</ul>;
}
function GroceryList({ lines }: { lines: WeeklyMealPlan["grocery"] }) {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const byAisle = lines.reduce<Record<string, typeof lines>>((a, l) => { (a[l.aisle] ??= []).push(l); return a; }, {});
  return (<div className="space-y-4">{Object.entries(byAisle).map(([aisle, ls]) => (<div key={aisle}><div className="eyebrow mb-1 capitalize">{aisle}</div><ul className="space-y-1">{ls.map((l) => { const k = `${l.ingredient}|${l.unit}`; const on = checked.has(k); return (<li key={k}><label className={cn("flex cursor-pointer items-center gap-3 px-2 py-1.5 text-sm hover:bg-bg", on && "text-fg-subtle line-through")}><input type="checkbox" checked={on} onChange={() => setChecked((s) => { const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n; })} className="size-4 accent-[var(--color-ember)]" /><span className="flex-1">{l.ingredient}</span><span className="tabular text-fg-subtle">{l.quantity} {l.unit}</span><span className="w-14 text-right tabular text-fg-subtle">£{l.estimatedCost.toFixed(2)}</span></label></li>); })}</ul></div>))}</div>);
}
