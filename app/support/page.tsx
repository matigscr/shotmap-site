import Link from "next/link";
import { StudioHeader } from "@/components/StudioHeader";
import { supportEmail } from "@/lib/support";
import s from "./help.module.css";

export const metadata = {
  title: "Support",
  description: "Get help with ShotMap Studio for Mac and ShotMap Studio Access on iPad and the web. Find projects, move files, and contact support."
};

const questions = [
  ["Where is my Mac license?", "Check the inbox and junk folder for the email address you used at checkout. If the message is missing or activation fails, contact support from that address. Include the error message, but leave out your license code."],
  ["How do I redeem the Access year included with my Mac purchase?", "Open Access and choose Redeem Included Access. Sign in with the same email address you used to buy the Mac app. If you already redeemed it, choose Sign In instead."],
  ["Why haven’t I received a sign-in code?", "Check the spelling of your email address and look in your spam or junk folder. If the code still hasn’t arrived, email support with the approximate time you requested it. Never forward a sign-in code."],
  ["Where are my iPad projects?", "Open Access on the same iPad and in the same browser or Home Screen app you used to save the draft. Choose Projects. Drafts stay on that device. Export a backup before clearing browser data or removing the app."],
  ["How do I move a project between Mac and iPad?", "On Mac, save your project and send the file to your iPad using AirDrop or Files. In Access, choose File → Open Project File. To move it back, choose File → Export Project File and open the exported file on your Mac. A PDF is for sharing the plan with your crew."],
  ["How do I add Access to my iPad Home Screen?", "Open Access in Safari, tap Share, then Add to Home Screen. Open the new icon before signing in. If you already have browser drafts, export them first so you can open them in the Home Screen app."]
];

export default function SupportPage() {
  return (
    <>
      <StudioHeader page="support" />
      <main className={s.page}>
        <p className={s.label}>Mac · iPad · Web</p>
        <h1>ShotMap Studio <span>support</span></h1>
        <div className={s.columns}>
          <div>
            <div className={s.starts}>
              <Link href="/trial"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/></svg>Set up on Mac <span>→</span></Link>
              <Link href="/access"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 19h2"/></svg>Get started with Access <span>→</span></Link>
            </div>
            <h2>Frequently asked questions</h2>
            {questions.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
          <aside>
            <h2>Contact support</h2>
            <p>Ask a question, report a problem or suggest a feature.</p>
            <a className={s.email} href={`mailto:${supportEmail}?subject=ShotMap%20Studio%20support`}>{supportEmail}</a>
            <p>For troubleshooting, include your device, app or browser version, and what happened. Leave out passwords, codes, payment details and confidential production material.</p>
            <div className={s.links}>
              <Link href="/privacy">Privacy policy</Link>
              <Link href="/refund">Refund policy</Link>
              <Link href="/access-subscription-terms">Access terms</Link>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
