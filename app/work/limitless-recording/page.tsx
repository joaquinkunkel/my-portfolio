import type { Metadata } from "next";
import {
  CaseStudy,
  Figure,
  IconVideo,
  List,
  MediaRow,
  P,
  PhoneVideo,
  Quote,
  Section,
} from "../CaseStudy";
import { LimitlessCover } from "./Cover";

export const metadata: Metadata = {
  title: "Fixing trust in on-screen recording controls · Joaquin Kunkel",
  description:
    "How a small UI inconsistency in the Limitless app revealed a bigger problem with communicating listening state.",
};

const asset = (name: string) => `/case-studies/limitless-recording/${name}`;
const img = (name: string) => asset(`${name}.jpg`);

export default function LimitlessRecordingCaseStudy() {
  return (
    <CaseStudy
      title="Fixing trust in on-screen recording controls"
      summary="A small UI inconsistency revealed a larger problem: the app wasn't clearly communicating when the Pendant was listening."
      cover={<LimitlessCover />}
      meta={[
        { label: "Company", value: "Limitless (acquired by Meta)" },
        { label: "Shipped", value: "July 2025" },
        { label: "Role", value: "Led UX, built in React Native" },
        { label: "Platform", value: "iOS & Android app + Pendant" },
      ]}
      stats={[
        { value: "9 of 10", label: "testers found the Listening toggle without help, across 10 user testing sessions" },
      ]}
    >
      <Section title="Context">
        <P>
          The Limitless Pendant is a wearable that records your conversations so you can search,
          summarize, and ask AI about them later. On the device, you press and hold for two seconds
          to start or stop listening, and the app mirrors that state.
        </P>
        <Figure
          src={img("pendant-press-hold")}
          alt="Pressing and holding the Pendant for two seconds toggles the microphone icon in the app header"
          caption="Press and hold the Pendant for 2 seconds to toggle listening."
        />
      </Section>

      <Section title="The problem">
        <P>
          Users often weren&apos;t sure how to toggle recording from the app. For a product that
          records your conversations, that small uncertainty breaks trust. People need clarity and
          control.
        </P>
        <P>
          Tapping the microphone in the header didn&apos;t toggle anything. It opened Pendant
          Settings, where a different toggle used different semantics for the same state.
        </P>
        <Figure
          src={img("inconsistent-semantics")}
          alt="Tapping the header icon opens Pendant Settings, which has its own Listening toggle"
          caption="One tap leads to another toggle, with inconsistent semantics."
        />
        <P>
          The header was also doing a lot, and the red &quot;listening&quot; state read more like
          an error than reassurance.
        </P>
        <Figure
          src={img("crowded-header")}
          alt="The app header with several icons, including a red microphone"
          caption="A crowded header, and a red state that reads as an alarm."
        />
      </Section>

      <Section title="Goals">
        <List>
          <li>Keep the listening state clear at all times.</li>
          <li>Make the toggle easy to find and use.</li>
          <li>Think holistically across the physical device and the app.</li>
        </List>
      </Section>

      <Section title="Process">
        <P>
          First, I moved the Listening toggle up to the main Settings view and removed it from
          Pendant Settings, so there was a single, obvious place to control it.
        </P>
        <Figure
          src={img("settings-toggle")}
          alt="The Listening toggle moved to the top of the main Settings screen"
          caption="Listening now lives at the top of Settings."
        />
        <P>
          Next, the indicator. The header seemed like the natural home, but it wasn&apos;t
          consistent across tabs. On Ask AI, the left side of the header was already taken.
        </P>
        <Figure
          src={img("no-room")}
          alt="Two app headers side by side; on Ask AI the left side is occupied by a menu button"
          caption="No consistent spot for the indicator in the header."
        />
        <P>
          So what&apos;s visible on every tab? The tab bar. I turned the Settings tab icon into the
          Pendant itself, glowing when it&apos;s listening. It links straight to the toggle, and
          even though the action differs from the device, the indicator matches it.
        </P>
        <Figure
          src={img("tab-indicator")}
          alt="The tab bar with the Settings tab shown as a Pendant icon"
          caption="Though the toggle action differs, the listening indicator matches."
        />
      </Section>

      <Section title="Building it">
        <P>
          I built the change myself in React Native, on top of the app&apos;s component library of
          80+ components, from atoms to full views, with front-end state managed in MobX. Being
          the one shipping it shaped two calls:
        </P>
        <List>
          <li>
            <b>A static glow, not an animated one.</b> The indicator sits in the tab bar on every
            screen, all day, so I shipped a static asset rather than spend battery and frame rate on
            an animation.
          </li>
          <li>
            <b>The tab icon first, the walkthrough later.</b> I shipped the indicator and the
            Settings toggle on their own, and pushed the onboarding walkthrough to a follow-up.
          </li>
        </List>
      </Section>

      <Section title="Results">
        <P>
          The new controls shipped in July 2025. In 10 user testing sessions, 9 of 10 testers found
          the Listening toggle without help.
        </P>
        <Quote>
          New UI is lovely. Loving the Airbnb-style icons.
          <cite>Member of the Limitless Slack community, July 2025</cite>
        </Quote>
      </Section>

      <Section title="Beyond the owner's phone">
        <P>
          The person wearing the Pendant isn&apos;t the only one affected. Everyone nearby is
          being recorded too, and they can&apos;t see the app. &quot;Is it listening?&quot; is the
          open question for this whole category of devices, and bystander consent starts with the
          wearer knowing the answer for certain. When the state is always visible and the toggle is
          one tap away, the wearer can answer honestly when someone asks, and turn it off right
          away. A clear signal for the owner is the first step toward signals the people around
          them can read too.
        </P>
      </Section>

      <Section title="Follow-ups">
        <List>
          <li>An onboarding walkthrough of the Listening toggle.</li>
          <li>Showing that it&apos;s working in the Lifelog empty state.</li>
          <li>Starred moments in the Lifelog icon.</li>
        </List>
        <MediaRow>
          <PhoneVideo
            src={asset("lifelog-empty-state.mp4")}
            caption="Showing it's working in the Lifelog empty state."
          />
          <IconVideo
            src={asset("lifelog-icon.mp4")}
            caption="Starred moments in the Lifelog icon."
            playbackRate={0.5}
          />
        </MediaRow>
      </Section>

      <Section title="Learnings">
        <List>
          <li>Listen to your intuition. A small nit can lead to big improvements.</li>
          <li>
            Physical interaction doesn&apos;t have to match on-screen interaction. In fact,
            it&apos;s often better when it doesn&apos;t.
          </li>
        </List>
      </Section>
    </CaseStudy>
  );
}
