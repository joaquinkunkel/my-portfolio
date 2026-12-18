import type { Metadata } from "next";
import { CaseStudy, Figure, List, P, Quote, Section } from "../CaseStudy";

export const metadata: Metadata = {
  title: "Encouraging TLDRs for async conversations · Joaquin Kunkel",
  description:
    "Strengthening Bubbles' growth loop by giving people context before they press play on a video message.",
};

const img = (name: string) => `/case-studies/bubbles-titles/${name}.jpg`;

export default function BubblesTitlesCaseStudy() {
  return (
    <CaseStudy
      eyebrow="Bubbles case study"
      title="Encouraging TLDRs for async conversations"
      summary="Strengthening the growth loop by improving how people receive an asynchronous video message."
      meta={[
        { label: "Company", value: "Bubbles" },
        { label: "Role", value: "Founding Product Designer" },
        { label: "Focus", value: "Growth, B2C web app" },
      ]}
      stats={[
        { value: "2.5×", label: "more new bubbles get a title (12% → 30%)" },
        { value: "78%", label: "of titled bubbles still get shared, no drop-off" },
      ]}
    >
      <Section title="Context">
        <P>
          Bubbles lets people send async screen recordings that others can watch and comment on.
          The sender and the receiver see the same view.
        </P>
        <Figure
          src={img("receiver-view")}
          alt="A Bubbles screen recording with an empty comments column on the left"
          caption="What both the sender and the receiver see."
        />
        <P>
          Our growth loop depends on receivers becoming senders: receive a bubble, create one,
          share it. Only 12% of new bubbles ever got a title.
        </P>
        <Figure
          src={img("funnel")}
          alt="Funnel: receive a bubble, create new bubble, set a title (12%), share bubble (77%)"
          caption="The growth loop, and the step almost nobody took."
        />
      </Section>

      <Section title="The problem">
        <P>
          Recipients often got no context on a bubble before pressing play. That hurt on two
          fronts:
        </P>
        <List>
          <li>
            <b>Business:</b> early drop-off limited the growth loop.
          </li>
          <li>
            <b>People:</b> &quot;I don&apos;t trust what I&apos;m getting from my contact, so
            I&apos;d rather talk on platforms I already know.&quot;
          </li>
        </List>
      </Section>

      <Section title="Goal">
        <P>Get more authors to set a title before sharing, measured by:</P>
        <List>
          <li>A 20% increase from creating a bubble to setting a title.</li>
          <li>No decrease from creating a bubble to sharing it.</li>
          <li>No decrease from setting a title to sharing.</li>
        </List>
        <Quote>
          Sender: &quot;Right, I should probably do that first.&quot;
          <br />
          Receiver: &quot;Oh okay, this is about X. Let&apos;s see...&quot;
          <cite>The reactions we were designing for</cite>
        </Quote>
      </Section>

      <Section title="First idea: prompt at the moment of sharing">
        <P>
          When someone is about to share, either by copying the link or sending it by email, we
          highlight the missing title.
        </P>
        <Figure
          src={img("share-prompt")}
          alt="Diagram: Copy link and Share buttons both lead to a Set a title prompt"
          caption="Catch authors right before they share."
        />
        <Figure
          src={img("title-popover")}
          alt="A Set a title popover over the Bubbles player"
          caption="A title popover at share time."
        />
        <P>It didn&apos;t hold up:</P>
        <List>
          <li>It felt fragile, especially when someone was in a rush.</li>
          <li>It interrupted what the user was trying to do.</li>
          <li>It didn&apos;t cover every way to share, such as copying the URL from the address bar.</li>
        </List>
      </Section>

      <Section title="Second idea: make the title the first thing you see">
        <P>
          Instead of interrupting the share, highlight the missing title any time before
          someone shares. I flipped the column layout so the video and its title come first.
        </P>
        <Figure
          src={img("flipped-layout")}
          alt="The Bubbles page with the video on the left and comments on the right, and an Untitled bubble heading"
          caption="Flipping the column layout puts the title up front."
        />
        <P>
          Then I added an overlay on the video at 0:00 with an auto-focused title field, so the
          title also becomes the cover receivers see before pressing play.
        </P>
        <Figure
          src={img("title-overlay")}
          alt="The title shown as an overlay on the first frame of the video"
          caption="The title doubles as the video's cover."
        />
        <Figure
          src={img("title-states")}
          alt="Untitled, editing, and titled states of the bubble heading"
          caption="Title states, from untitled to set."
        />
        <List>
          <li>The title is the first called-out action after recording.</li>
          <li>It doesn&apos;t interrupt anyone.</li>
          <li>
            It repeats the title in two places. That was acceptable, since tools like Notion do
            the same.
          </li>
          <li>
            It was a big layout change. Video first, then comments, felt more natural left to
            right, and users seemed perfectly fine setting a title before sharing.
          </li>
        </List>
      </Section>

      <Section title="Results">
        <P>
          The share of new bubbles with a title went from 12% to 30%, a 2.5× lift that far beat
          our 20% target. Sharing held steady: 78% of titled bubbles were shared, compared with 77%
          before.
        </P>
        <Figure
          src={img("results")}
          alt="Results: create to set title went from 12% to 30% (2.5×), set title to share went from 77% to 78%"
          caption="A clear win on the target metric, with no cost to sharing."
        />
      </Section>

      <Section title="Follow-ups">
        <List>
          <li>LLMs.</li>
          <li>Authoring starting points other than recording.</li>
          <li>Differentiating Bubbles from Loom.</li>
          <li>Breadcrumbs with channels and workspaces.</li>
          <li>B2B.</li>
        </List>
      </Section>

      <Section title="Learnings">
        <List>
          <li>Don&apos;t jump to visual treatment too fast. Explore breadth-first.</li>
          <li>Don&apos;t be afraid to move building blocks around.</li>
          <li>Start simple.</li>
        </List>
      </Section>
    </CaseStudy>
  );
}
