"use client";
import { BAR_NAMES, BAR_CHOICES_KG, BAR_CHOICES_LB, DEFAULT_BARS_KG, kgToLb, lbToKg, type BarKind } from "@kettleworth/core";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, Download, LogOut, Moon, Sun, Trash2, Plane, Thermometer, Bandage, Clock, Baby, CircleDot, Volume2, VolumeX } from "lucide-react";
import type { Style, TrainingProfile } from "@kettleworth/types";
import type { SoundMode } from "@kettleworth/core";
import { Button, Chip, ChipGroup, Field, Input, Segmented, Slider, cn, toast } from "@kettleworth/ui";
import { Panel } from "@/components/app/panel";
import { Screen } from "@/components/app/screen";
import { authClient } from "@/lib/auth-client";
import { applySoundMode, soundMode } from "@/lib/sound-pref";
import { sampleChime } from "@/lib/chime";
import { useClientValue } from "@/lib/use-client-value";

/** Named here rather than imported from the picker so settings does not pull the whole screen in. */
const WORLD_NAMES: Record<Style, string> = { carbon: "Carbon", arc: "Arc", sanctuary: "Sanctuary" };
const SOUND_LINES: Record<SoundMode, string> = {
  on: "A set landing and the end of rest both make a sound, in this world's own voice.",
  rest: "Only the end of rest. Your sets land in silence.",
  off: "Nothing makes a sound. The rest timer still buzzes if your phone allows it.",
};
const WORLD_LINES: Record<Style, string> = {
  carbon: "A dark room with one hard light.",
  arc: "A chapter in a fight, where a set lands.",
  sanctuary: "A stone hall, where the arch fills.",
};

export function SettingsView({ user, profile, aiSummary, providerCount, ai }: { user: { name: string; email: string }; profile: TrainingProfile | null; aiSummary: string | null; providerCount: number; ai: boolean }) {
  const router = useRouter();
  // Carbon is the default, so the control reads "Carbon" before the cookie is known too.
  const cookieTheme = useClientValue(() => (/(?:^|; )kw-theme=light/.test(document.cookie) ? "light" : "dark"), "dark" as const);
  const [chosen, setChosen] = useState<"system" | "light" | "dark" | null>(null);
  const theme = chosen ?? cookieTheme;
  // Sound is a device setting, like the theme, so it is read from the cookie rather than the
  // profile and it applies the moment it is pressed. On is the default and the fallback.
  const cookieSound = useClientValue(soundMode, "on" as SoundMode);
  const [pickedSound, setPickedSound] = useState<SoundMode | null>(null);
  const sound = pickedSound ?? cookieSound;
  const [p, setP] = useState<Partial<TrainingProfile>>(profile ?? {});
  const [busy, setBusy] = useState<string | null>(null);
  const [confirmText, setConfirmText] = useState("");

  /*
   * Write it, then play it. The order matters: the sample goes through the same gate as every
   * other sound, so it can only be heard once the setting that permits it is already in place.
   * Pressing the control is itself the gesture a browser requires before it will make a noise,
   * which is why this is the one place a preview is possible at all.
   */
  function applySound(next: SoundMode) {
    setPickedSound(next);
    applySoundMode(next);
    if (next !== "off") sampleChime(p.style ?? "carbon", next === "rest" ? "rest" : "landing");
  }

  function applyTheme(t: "system" | "light" | "dark") {
    setChosen(t);
    const year = 60 * 60 * 24 * 365;
    document.cookie = t === "system" ? "kw-theme=; path=/; max-age=0; samesite=lax" : `kw-theme=${t}; path=/; max-age=${year}; samesite=lax`;
    document.documentElement.dataset.theme = t === "light" ? "light" : "dark";
  }
  async function save() { setBusy("save"); const r = await fetch("/api/profile", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ patch: p }) }); setBusy(null); if (!r.ok) return toast.error("Couldn't save"); toast.success("Profile updated. Regenerate your programme to apply changes."); router.refresh(); }
  async function del() { setBusy("delete"); const r = await fetch("/api/account/delete", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ confirm: "DELETE" }) }); setBusy(null); if (!r.ok) return toast.error("Couldn't delete"); await authClient.signOut(); window.location.assign(new URL("/", window.location.origin)); }
  const set = (patch: Partial<TrainingProfile>) => setP((x) => ({ ...x, ...patch }));
  const rit = p.rituals ?? {};
  const setRit = (patch: Partial<NonNullable<TrainingProfile["rituals"]>>) => set({ rituals: { ...rit, ...patch } });
  const [modeUntil, setModeUntil] = useState("");
  async function lifeMode(mode: TrainingProfile["lifeMode"]["mode"]) {
    setBusy(`mode-${mode}`);
    const r = await fetch("/api/life-mode", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode, until: modeUntil || null }) });
    setBusy(null);
    if (!r.ok) return toast.error("Couldn't change mode");
    set({ lifeMode: { mode, since: new Date().toISOString().slice(0, 10), until: modeUntil || null } });
    toast.success(mode === "normal" ? "Back to the full plan." : `${mode} mode on. Upcoming sessions adjusted.`); router.refresh();
  }
  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <Screen className="mx-auto max-w-3xl">
      <div>
        {/*
          This was a "Settings" label above the account name as the heading - the one eyebrow on
          the app that was carrying real information, because a bare name does not say which
          screen you are on. Cutting it would have lost that, so the heading takes the job and
          the account becomes what it actually is: the content of the screen, not its title.
        */}
        <h1 className="font-display text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-fg-muted">{user.name}</p>
        <p className="text-sm text-fg-subtle">{user.email}</p>
      </div>
      <Panel title="Bars" note="Barbell weights are logged as the total, bar included. Set your gym's bars once and the session screen shows the plates for each side. Dumbbells are always the number on one dumbbell.">
        <div className="grid gap-3 sm:grid-cols-2">
          {(Object.keys(BAR_NAMES) as BarKind[]).map((kind) => { const imperial = (p.units ?? "metric") === "imperial"; const choices = (imperial ? BAR_CHOICES_LB : BAR_CHOICES_KG)[kind]; const current = p.barWeights?.[kind] ?? DEFAULT_BARS_KG[imperial ? "imperial" : "metric"][kind]; const currentDisp = Math.round((imperial ? kgToLb(current) : current) * 10) / 10; return (
            <Field key={kind} label={BAR_NAMES[kind]}><ChipGroup>{choices.map((c) => <Chip key={c} className="h-8 px-3 text-xs" selected={Math.abs(currentDisp - c) < 0.2} onClick={() => set({ barWeights: { ...(p.barWeights ?? {}), [kind]: imperial ? Math.round(lbToKg(c) * 100) / 100 : c } })}>{c === 0 ? "Not counted" : `${c} ${imperial ? "lb" : "kg"}`}</Chip>)}</ChipGroup></Field>); })}
        </div>
      </Panel>
      <Panel title="Theme" note="Two settings: which theme the whole app wears, and whether it runs dark or light. They are independent, so any theme can run either way.">
        {/*
          This panel used to say "your world", which is what the design calls these, and the
          owner's note was that nobody would understand that a theme was being changed. So it
          says theme, it shows the three of them rather than describing them, and the current
          one is marked on the face of the screen instead of in a sentence.
        */}
        <p className="meta mb-2">App theme</p>
        <div className="flex gap-2">
          {(["carbon", "arc", "sanctuary"] as Style[]).map((st) => {
            const on = (p.style ?? "carbon") === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => router.push("/app/style")}
                aria-current={on}
                data-style={st}
                data-theme={st === "carbon" ? "dark" : "light"}
                className={cn("flex-1 overflow-hidden border bg-bg p-3 text-left text-fg transition-colors", on ? "border-rule-strong" : "border-rule hover:border-rule-strong")}
              >
                <p className="font-display text-xl leading-none tracking-tightest">82<span className="text-2xs">.5</span></p>
                <p className="meta mt-1 truncate">{WORLD_NAMES[st]}</p>
                <div aria-hidden className="mt-2 h-1 bg-rule"><div className="h-full w-2/3 bg-volt" /></div>
              </button>
            );
          })}
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-fg-muted"><span className="text-fg">{WORLD_NAMES[p.style ?? "carbon"]}</span> is on. {WORLD_LINES[p.style ?? "carbon"]}</p>
          <Button variant="secondary" size="sm" onClick={() => router.push("/app/style")}>Change theme <ChevronRight /></Button>
        </div>

        <div className="mt-5 border-t border-rule pt-4">
          <Segmented value={theme} onChange={applyTheme} options={[{ value: "dark", label: <span className="flex items-center gap-1.5"><Moon className="size-3.5" aria-hidden /> Dark</span> }, { value: "light", label: <span className="flex items-center gap-1.5"><Sun className="size-3.5" aria-hidden /> Light</span> }]} label="Dark or light" />
        </div>

        {/*
          Two sounds, two different jobs, so this is three answers rather than a switch: the
          end of rest is a tool and a landing is an acknowledgement, and a gym is a place
          where you might want the first and not the second.
        */}
        <div className="mt-4">
          <Segmented
            value={sound}
            onChange={applySound}
            options={[
              { value: "on", label: <span className="flex items-center gap-1.5"><Volume2 className="size-3.5" aria-hidden /> On</span> },
              { value: "rest", label: "Rest only" },
              { value: "off", label: <span className="flex items-center gap-1.5"><VolumeX className="size-3.5" aria-hidden /> Off</span> },
            ]}
            label="Sound"
          />
          <p className="mt-2 text-sm text-fg-muted">{SOUND_LINES[sound]}</p>
        </div>
      </Panel>
      {profile && (
        <Panel title="Training profile" note={ai ? "Coach: live" : "Coach: templated on this server"}>
          {aiSummary ? <p className="measure mb-4 text-sm text-fg-muted">{aiSummary}</p> : null}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Units"><Segmented value={p.units ?? "metric"} onChange={(v) => set({ units: v })} options={[{ value: "metric", label: "kg · cm" }, { value: "imperial", label: "lb · ft" }]} label="Units" /></Field>
            <Field label="Days per week"><ChipGroup>{[1, 2, 3, 4, 5, 6, 7].map((d) => <Chip key={d} className="h-8 px-3 text-xs" selected={p.daysPerWeek === d} onClick={() => set({ daysPerWeek: d })}>{d}</Chip>)}</ChipGroup></Field>
            <Field label={`Session length: ${p.sessionMinutes} min`}><Slider aria-label="Session minutes" min={20} max={120} step={5} value={[p.sessionMinutes ?? 60]} onValueChange={([v]) => set({ sessionMinutes: v })} /></Field>
            <Field label="Variety" hint="Steady: same lifts all block. Balanced: anchors fixed, accessories rotate each block. High: rotate every 2 weeks and vary main lifts between blocks."><Segmented value={p.varietyPreference ?? "balanced"} onChange={(v) => set({ varietyPreference: v })} options={[{ value: "steady", label: "Steady" }, { value: "balanced", label: "Balanced" }, { value: "high", label: "High" }]} label="Variety" /></Field>
            <Field label="Weight (kg)"><Input inputMode="decimal" value={p.weightKg ?? ""} onChange={(e) => set({ weightKg: e.target.value ? Number(e.target.value) : undefined })} /></Field>
            <Field label="Primary goal"><ChipGroup>{(["fat_loss", "muscle", "strength", "endurance", "general_health", "sport"] as const).map((g) => <Chip key={g} className="h-8 px-3 text-xs capitalize" selected={p.primaryGoal === g} onClick={() => set({ primaryGoal: g, goals: [...new Set([...(p.goals ?? []), g])] })}>{g.replace(/_/g, " ")}</Chip>)}</ChipGroup></Field>
          </div>
          <div className="mt-5 flex gap-2"><Button onClick={save} loading={busy === "save"}>Save profile</Button><Button variant="secondary" onClick={() => router.push("/app/onboarding")}>Redo full intake</Button></div>
        </Panel>
      )}
      <Panel id="rituals" title="Rituals" note="The moments the app shows up. Set them once and the coach keeps them." className="scroll-mt-20" >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Wake time"><Input type="time" value={rit.wakeTime ?? ""} onChange={(e) => setRit({ wakeTime: e.target.value || undefined })} /></Field>
          <Field label="Evening reflection"><Input type="time" value={rit.reflectionTime ?? ""} onChange={(e) => setRit({ reflectionTime: e.target.value || undefined })} /></Field>
          <Field label="Training window"><div className="grid grid-cols-2 gap-2"><Input type="time" value={rit.trainingWindow?.start ?? ""} onChange={(e) => setRit({ trainingWindow: { start: e.target.value, end: rit.trainingWindow?.end ?? "20:00" } })} /><Input type="time" value={rit.trainingWindow?.end ?? ""} onChange={(e) => setRit({ trainingWindow: { start: rit.trainingWindow?.start ?? "06:00", end: e.target.value } })} /></div></Field>
          <Field label="Weigh-in day"><ChipGroup>{DAYS.map((d, i) => <Chip key={d} className="h-8 px-3 text-xs" selected={rit.weighInDay === i} onClick={() => setRit({ weighInDay: rit.weighInDay === i ? undefined : i })}>{d}</Chip>)}</ChipGroup></Field>
          <Field label="Body check day"><ChipGroup>{DAYS.map((d, i) => <Chip key={d} className="h-8 px-3 text-xs" selected={rit.photoDay === i} onClick={() => setRit({ photoDay: rit.photoDay === i ? undefined : i })}>{d}</Chip>)}</ChipGroup></Field>
        </div>
        <Button className="mt-5" onClick={save} loading={busy === "save"}>Save rituals</Button>
      </Panel>
      <Panel id="life" title="Life mode" note="Life changes; the plan should flex, not break." className="scroll-mt-20">
        <p className="mb-4 text-sm text-fg-muted">Current: <span className="capitalize text-fg">{p.lifeMode?.mode ?? "normal"}</span>{p.lifeMode?.until ? ` until ${p.lifeMode.until}` : ""}.</p>
        <div className="grid gap-2 sm:grid-cols-3">{([["travel", Plane, "Travelling", "Bodyweight and band versions"], ["ill", Thermometer, "Ill", "Pause without losing your streak"], ["injured", Bandage, "Injured", "Add the injury below; swaps apply"], ["busy", Clock, "Busy", "Main lifts only, 30 minutes"], ["newborn", Baby, "New parent", "Two short sessions a week"], ["normal", CircleDot, "Back to normal", "Restore the full plan"]] as const).map(([m, I, l, d]) => (
          <button key={m} type="button" onClick={() => lifeMode(m)} disabled={busy?.startsWith("mode")} aria-pressed={(p.lifeMode?.mode ?? "normal") === m} className={`flex items-start gap-3 rounded-md border p-3.5 text-left transition-colors ${(p.lifeMode?.mode ?? "normal") === m ? "border-volt bg-bg" : "border-rule hover:border-rule-strong"}`}><I className="mt-0.5 size-4 shrink-0 text-fg-muted" aria-hidden /><span><span className="block text-sm">{l}</span><span className="text-xs text-fg-muted">{d}</span></span></button>))}</div>
        <Field className="mt-4" label="Until (optional)" hint="Leave blank for two weeks; you can switch back any time."><Input type="date" value={modeUntil} onChange={(e) => setModeUntil(e.target.value)} className="max-w-[200px]" /></Field>
      </Panel>
      <Panel title="Your data">
        <p className="measure text-sm text-fg-muted">Export everything we hold about you as JSON, or delete your account. Deleting revokes {providerCount} connected provider{providerCount === 1 ? "" : "s"}, removes all synced health data and cannot be undone.</p>
        <div className="mt-4 flex flex-wrap gap-2"><Button asChild variant="secondary"><a href="/api/account/export" download><Download /> Export my data</a></Button><Button variant="ghost" onClick={async () => { await authClient.signOut(); window.location.assign(new URL("/", window.location.origin)); }}><LogOut /> Sign out</Button></div>
        <div className="mt-5 rounded-md border border-rule-strong p-4">
          <p className="meta">Delete account</p>
          <div className="mt-2 flex flex-wrap items-center gap-2"><Input className="max-w-[200px]" placeholder='Type "DELETE"' value={confirmText} onChange={(e) => setConfirmText(e.target.value)} aria-label="Type DELETE to confirm" /><Button variant="danger" disabled={confirmText !== "DELETE"} loading={busy === "delete"} onClick={del}><Trash2 /> Delete permanently</Button></div>
        </div>
      </Panel>
    </Screen>
  );
}
