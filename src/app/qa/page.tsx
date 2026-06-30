import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { QABrowser, type QAItem } from "@/components/qa-browser";
import { QuestionForm } from "@/components/question-form";
import { getQA, getSiteSettings, QA_CATEGORY_LABELS } from "@/sanity/queries";

// Fallback content if the CMS is empty or unreachable, so the page always renders.
const fallbackQA: QAItem[] = [
  {
    _id: "f1",
    question: "How do I know if God has forgiven me?",
    answer:
      "Forgiveness is not a feeling — it is a fact grounded in God's promise. 1 John 1:9 says: 'If we confess our sins, He is faithful and just to forgive us.' The moment you confess, it is done. The enemy uses guilt to make you doubt what God has already settled.",
    category: "Faith & Salvation",
    answeredBy: null,
  },
  {
    _id: "f2",
    question: "Is it okay to be angry at God?",
    answer:
      "Yes. God is big enough to handle your anger. The Psalms are full of raw, honest cries to God — Psalm 22 even begins with 'My God, my God, why have you forsaken me?' Bringing your real emotions to God is not disrespect. It is intimacy.",
    category: "Prayer",
    answeredBy: null,
  },
  {
    _id: "f3",
    question: "How can I hear God speaking to me?",
    answer:
      "God speaks through His Word (the Bible), through prayer, through other believers, through peace, and sometimes through that quiet inner voice. The key is making space to listen — slow down, open the Bible, and ask Him to speak. He will.",
    category: "Prayer",
    answeredBy: null,
  },
];

export const revalidate = 60;

export default async function QAPage() {
  const [rows, settings] = await Promise.all([getQA(), getSiteSettings()]);

  const items: QAItem[] =
    rows.length > 0
      ? rows.map((r) => ({
          _id: r._id,
          question: r.question,
          answer: r.answer,
          category: r.category ? QA_CATEGORY_LABELS[r.category] ?? r.category : null,
          answeredBy: r.answeredBy,
        }))
      : fallbackQA;

  return (
    <>
      <PageHero
        eyebrow="Honest, Bible-based answers"
        title="Questions & Answers"
        subtitle="Honest, Bible-based answers to the questions women are really asking."
        image={settings.sectionImageUrls?.qa ?? "/images/banner-qa.png"}
        banner={settings.sectionBanners?.qa}
      />

      <Container className="py-16 sm:py-20">
        <QABrowser items={items} />

        <div className="mt-16 scroll-mt-24" id="ask">
          <QuestionForm />
        </div>
      </Container>
    </>
  );
}
