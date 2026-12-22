import { requireUser } from "@/lib/session";
import { listLetters, coachHistory, aiAvailable, getProfile } from "@kettleworth/api";
import { redirect } from "next/navigation";
import { CoachView } from "@/components/coach/coach-view";
import { Screen } from "@/components/app/screen";
import { dayMonth } from "@/lib/format";
import { ScreenHero } from "@/components/app/hero";
import { ART } from "@/lib/art";

export const metadata = { title: "Coach" };
export const dynamic = "force-dynamic";

export default async function Coach() {
  const user = await requireUser();
  const rec = await getProfile(user.id);
  if (!rec?.onboardingCompletedAt) redirect("/app/onboarding");
  const [letters, history] = await Promise.all([listLetters(user.id), coachHistory(user.id)]);
  const unread = letters.filter((l) => !l.readAt).length;

  /*
   * One of the two screens that answers with words rather than a figure. Forcing a number on
   * to a conversation would be the kind of dashboard-by-default decision the revamp is there
   * to undo, so the hero carries the latest letter's own headline instead.
   */
  return (
    <>
      <ScreenHero
        art={ART.coach}
        priority
        eyebrow={unread ? `Your coach · ${unread} unread` : "Your coach"}
        /*
          The label used to read "This week, read back" directly above a title that reads
          "Your week, read back." - a label echoing the heading under it, which is the eyebrow
          habit wearing a sentence. A label either carries information the title does not, or
          it should not be on the screen. This one now carries when the letter was written,
          and says plainly when there is not one yet.
        */
        label={letters[0] ? `Written ${dayMonth(letters[0].weekStartsOn)}` : "No letter yet"}
        title={letters[0]?.headline ?? "Your week, read back."}
      />

      <Screen flush className="pt-10">
        <CoachView
          letters={letters.map((l) => ({ id: l.id, weekStartsOn: l.weekStartsOn, headline: l.headline, body: l.body, adaptations: l.adaptations, readAt: l.readAt?.toISOString() ?? null, generatedBy: l.generatedBy }))}
          history={history.map((m) => ({ id: m.id, role: m.role, content: m.content, actions: m.actions, at: m.createdAt.toISOString() }))}
          ai={aiAvailable()}
          name={user.name.split(" ")[0] ?? ""}
        />
        </Screen>
    </>
  );
}
