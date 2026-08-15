import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { QABrowser, type QAItem } from "@/components/qa-browser";
import { QuestionForm } from "@/components/question-form";
import { getQA, getSiteSettings, QA_CATEGORY_LABELS } from "@/sanity/queries";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60;

export const metadata = pageMeta({
  title: "Questions & Answers",
  description:
    "Honest, Bible-based answers to real questions about faith, salvation, prayer, marriage, and life with Jesus.",
  path: "/qa",
});

export default async function QAPage() {
  const [rows, settings] = await Promise.all([getQA(), getSiteSettings()]);

  const items: QAItem[] = rows.map((r) => ({
    _id: r._id,
    question: r.question,
    answer: r.answer,
    category: r.category ? QA_CATEGORY_LABELS[r.category] ?? r.category : null,
    answeredBy: r.answeredBy,
  }));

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
