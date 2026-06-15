import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const placeholderQA = [
  {
    q: "How do I know if God has forgiven me?",
    a: "Forgiveness is not a feeling — it is a fact grounded in God's promise. 1 John 1:9 says: 'If we confess our sins, He is faithful and just to forgive us.' The moment you confess, it is done. The enemy uses guilt to make you doubt what God has already settled.",
    category: "Faith & Salvation",
  },
  {
    q: "Is it okay to be angry at God?",
    a: "Yes. God is big enough to handle your anger. The Psalms are full of raw, honest cries to God — Psalm 22 even begins with 'My God, my God, why have you forsaken me?' Bringing your real emotions to God is not disrespect. It is intimacy.",
    category: "Prayer",
  },
  {
    q: "How can I hear God speaking to me?",
    a: "God speaks through His Word (the Bible), through prayer, through other believers, through peace, and sometimes through that quiet inner voice. The key is making space to listen — slow down, open the Bible, and ask Him to speak. He will.",
    category: "Prayer",
  },
  {
    q: "What does the Bible say about depression?",
    a: "Depression is real and God's Word acknowledges it. Elijah, David, and even Jesus experienced deep grief. Scripture does not shame you for struggling — it invites you to bring your heaviness to Him (Matthew 11:28). Please also seek professional support alongside faith.",
    category: "General",
  },
  {
    q: "Can God really use someone like me?",
    a: "God's entire track record is using unlikely people. Moses stuttered. David was an adulterer. Peter denied Jesus three times. Your mess does not disqualify you — it qualifies you to speak to others who feel the same way.",
    category: "Faith & Salvation",
  },
  {
    q: "How do I pray when I have nothing left to say?",
    a: "Just show up. Sit with Him in silence. Romans 8:26 says the Spirit intercedes for us when we don't know what to pray. Sometimes the most powerful prayer is simply: 'God, I am here. I don't have words. But I am here.'",
    category: "Prayer",
  },
];

const categories = ["All", "Faith & Salvation", "Prayer", "General", "Marriage & Family", "Bible Study"];

export default function QAPage() {
  return (
    <>
      <PageHero
        title="Questions & Answers"
        subtitle="Honest, Bible-based answers to the questions women are really asking."
        image="/images/card-qa.png"
      />

      <Container className="py-16 sm:py-20">
        <div className="mb-10 flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <span key={cat} className="cursor-pointer rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-foreground/70 hover:border-rose/40 hover:text-rose-deep transition-colors">
              {cat}
            </span>
          ))}
        </div>

        <div className="mx-auto max-w-3xl space-y-6">
          {placeholderQA.map((item) => (
            <div key={item.q} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-1 text-xs font-medium uppercase tracking-wide text-rose">{item.category}</div>
              <h3 className="mb-3 flex items-start gap-3 text-lg font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
                <MessageCircle size={20} className="mt-0.5 shrink-0 text-rose" />
                {item.q}
              </h3>
              <p className="pl-8 text-foreground/75 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="text-foreground/70">Have a question you&apos;d like answered?</p>
          <Button href="/contact" size="lg" className="mt-4">
            Submit Your Question
          </Button>
        </div>
      </Container>
    </>
  );
}
