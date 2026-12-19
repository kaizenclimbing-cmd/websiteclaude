import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const PLAN_LINK = "https://buy.stripe.com/28EcN684Se9fdtt9ud7ss0u";
const CALL_LINK = "https://buy.stripe.com/aFafZi0Cq8OVcpp35P7ss0v";

const steps = [
  {
    when: "Today",
    title: "You pay",
    text: "Buy a Christmas present for someone, or make a reservation.",
  },
  {
    when: "Before Christmas",
    title: "We check the email",
    text: "I'll send them a personalised email on Christmas Day to let them know about the gift. I'll check it over with you first.",
  },
  {
    when: "After Christmas",
    title: "A call with them",
    text: "Then I'll arrange a call with them.",
  },
  {
    when: "After the call",
    title: "Their training",
    text: "Then I'll write them a 6 week personalised training programme. Coaching call gifts get the call and the one-page review.",
  },
];

const terms = [
  {
    q: "1. Who you're buying from",
    a: [
      "Gifts are sold by Kaizen Climbing, a sole trader business run by Mackenzie William Martin (Buster Martin). Your contract is with me, not with the person receiving the gift. You can reach me by replying to your order confirmation email.",
    ],
  },
  {
    q: "2. What's included",
    a: [
      "6 week personalised plan, £200: a call with the person, then a written 6 week training programme made for them. I aim to send the plan within 7 days of the call.",
      "Coaching call, £100: a one-to-one call, then a one-page review by email. I'll review footage they share, talk through their tactics on a project, or talk through an injury to get them moving on the wall again.",
    ],
  },
  {
    q: "3. How the gift is delivered",
    a: [
      "At checkout you give me their email address. I send you the gift email to check before it goes out. I won't send it until you've said yes, and I'll hold it if I haven't heard from you by 24 December. The email goes to them on 25 December 2026. By giving me their email you're confirming you're happy for me to use it for this.",
    ],
  },
  {
    q: "4. Using the gift",
    a: [
      "They have 6 months from 25 December 2026 to book their call. We agree dates and times between us. If they can't use it, you can ask me to give the gift to someone else before it expires.",
    ],
  },
  {
    q: "5. Your 14-day right to cancel",
    a: [
      "You can cancel within 14 days of buying and get a full refund, without giving a reason. The 14 days start the day after you pay. To cancel, email me clearly saying you want to cancel and which order it was. I'll refund you to the card or account you paid with within 14 days of hearing from you.",
      "If you ask me to start work during those 14 days, for example by booking the call, and you then cancel, I'll keep a fair amount for the work already done and refund the rest. I won't start any work in the cooling-off period unless you or the person you bought it for asks me to.",
    ],
  },
  {
    q: "6. After the 14 days",
    a: [
      "After the cooling-off period I don't offer refunds just because you've changed your mind, apart from anything the law gives you. If the service isn't carried out with reasonable care and skill, you can ask me to put it right, and if I can't, you're entitled to a refund or price reduction. Nothing here affects your statutory rights.",
    ],
  },
  {
    q: "7. Training advice and injuries",
    a: [
      "Plans and reviews are training advice, not medical advice or a diagnosis. Climbing carries a risk of injury. If they have an injury or health condition, they should get it checked by a doctor or physio and tell me about it so I can work around it. They're responsible for training safely and within their own limits. Nothing in these terms limits my responsibility for death or personal injury caused by my negligence, or for anything the law doesn't allow me to limit.",
    ],
  },
  {
    q: "8. Your information",
    a: [
      "I use names and email addresses only to deliver the gift and the coaching. Payments are handled by Stripe. I keep order records for as long as I need them for my accounts and to answer any questions. I won't add the person you buy for to my mailing list unless they choose to join. You can ask me to show, correct or delete what I hold about you or them.",
    ],
  },
  {
    q: "9. Other things",
    a: [
      "These terms are governed by the law of England and Wales. If you live elsewhere, you keep any consumer rights your own country gives you that can't be waived. If you have a complaint, email me first and I'll answer it.",
      "Last updated 19 December 2026.",
    ],
  },
];

const GiftsPage = () => {
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <main style={{ backgroundColor: "hsl(var(--void-black))" }}>
      {/* ── HERO ── */}
      <section
        className="pt-28 pb-16"
        style={{
          backgroundColor: "hsl(var(--void-dark))",
          borderBottom: "2px solid hsl(var(--neon-green))",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <p
            className="font-mono text-xs tracking-[0.25em] mb-3"
            style={{ color: "hsl(var(--neon-orange))" }}
          >
            // CHRISTMAS GIFTS
          </p>
          <h1
            className="font-display text-5xl sm:text-7xl leading-none mb-4 max-w-4xl"
            style={{ color: "hsl(var(--chalk-white))" }}
          >
            Gift a training plan or coaching
          </h1>
          <div className="w-24 h-0.5 mt-4 mb-6" style={{ backgroundColor: "hsl(var(--neon-green))" }} />
          <p
            className="font-mono text-lg leading-relaxed max-w-xl mb-8"
            style={{ color: "hsl(var(--chalk-white))" }}
          >
            Gift someone focus, training and the support of a professional climber and coach.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#gifts" className="btn-neon">CHOOSE A GIFT</a>
            <a href="#how" className="btn-outline-neon">HOW IT WORKS</a>
          </div>
        </div>
      </section>

      {/* ── GIFTS ── */}
      <section id="gifts" className="py-20" style={{ backgroundColor: "hsl(var(--void-black))" }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-mono text-xs tracking-[0.25em] mb-3" style={{ color: "hsl(var(--neon-orange))" }}>
            // SELECT A GIFT
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-none mb-12" style={{ color: "hsl(var(--chalk-white))" }}>
            PICK THE GIFT
          </h2>
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            <div
              className="h-full flex flex-col p-8"
              style={{ backgroundColor: "hsl(var(--void-mid))", border: "2px solid hsl(var(--neon-green))" }}
            >
              <p className="font-mono text-xs tracking-widest mb-2" style={{ color: "hsl(var(--neon-orange))" }}>
                [GIFT 01]
              </p>
              <h3 className="font-display text-3xl leading-tight mb-1" style={{ color: "hsl(var(--neon-green))" }}>
                6 WEEK PERSONALISED PLAN
              </h3>
              <p className="font-mono text-xs uppercase tracking-wider mb-6" style={{ color: "hsl(var(--chalk-white) / 0.7)" }}>
                One-off training programme
              </p>
              <ul className="space-y-3 font-mono text-sm leading-relaxed mb-8 flex-1" style={{ color: "hsl(var(--chalk-white) / 0.9)" }}>
                {[
                  "A call with them first, then a 6 week personalised training programme written for them.",
                  "The plans are totally personalised. I'm not the type of coach to use any templates.",
                  "They'll work around real-life facilities and someone's goals.",
                  "I can also help them rehab any injuries.",
                ].map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span style={{ color: "hsl(var(--neon-green))" }} className="flex-shrink-0 text-xs pt-1">►</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="font-display text-5xl mb-6" style={{ color: "hsl(var(--chalk-white))" }}>
                £200 <span className="font-mono text-xs tracking-widest uppercase" style={{ color: "hsl(var(--chalk-white) / 0.7)" }}>one-off</span>
              </p>
              <div className="border-t pt-6 mt-auto" style={{ borderColor: "hsl(var(--void-light))" }}>
                <a href={PLAN_LINK} className="btn-outline-neon">BUY THE 6 WEEK PLAN</a>
                <p className="font-mono text-xs mt-4" style={{ color: "hsl(var(--chalk-white) / 0.7)" }}>
                  Secure checkout by Stripe. You'll enter their name, their email and a little note about them.
                </p>
              </div>
            </div>

            <div
              className="h-full flex flex-col p-8"
              style={{ backgroundColor: "hsl(var(--void-mid))", border: "2px solid hsl(var(--neon-orange))" }}
            >
              <p className="font-mono text-xs tracking-widest mb-2" style={{ color: "hsl(var(--neon-orange))" }}>
                [GIFT 02]
              </p>
              <h3 className="font-display text-3xl leading-tight mb-1" style={{ color: "hsl(var(--neon-orange))" }}>
                COACHING CALL
              </h3>
              <p className="font-mono text-xs uppercase tracking-wider mb-6" style={{ color: "hsl(var(--chalk-white) / 0.7)" }}>
                Call plus one-page review
              </p>
              <ul className="space-y-3 font-mono text-sm leading-relaxed mb-8 flex-1" style={{ color: "hsl(var(--chalk-white) / 0.9)" }}>
                {[
                  "A one-to-one coaching call with me.",
                  "I'll review their footage.",
                  "We can talk through their tactics on a project.",
                  "Or talk through an injury, to get them moving on the wall again.",
                  "After the call, they get a one-page email review with any help.",
                ].map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span style={{ color: "hsl(var(--neon-orange))" }} className="flex-shrink-0 text-xs pt-1">►</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="font-display text-5xl mb-6" style={{ color: "hsl(var(--chalk-white))" }}>
                £100 <span className="font-mono text-xs tracking-widest uppercase" style={{ color: "hsl(var(--chalk-white) / 0.7)" }}>one-off</span>
              </p>
              <div className="border-t pt-6 mt-auto" style={{ borderColor: "hsl(var(--void-light))" }}>
                <a href={CALL_LINK} className="btn-outline-orange">BUY THE COACHING CALL</a>
                <p className="font-mono text-xs mt-4" style={{ color: "hsl(var(--chalk-white) / 0.7)" }}>
                  Secure checkout by Stripe. You'll enter their name, their email and a little note about them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        id="how"
        className="py-20"
        style={{
          backgroundColor: "hsl(var(--void-dark))",
          borderTop: "2px solid hsl(var(--void-light))",
          borderBottom: "2px solid hsl(var(--void-light))",
        }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <p className="font-mono text-xs tracking-[0.25em] mb-3" style={{ color: "hsl(var(--neon-orange))" }}>
            // HOW IT WORKS
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-none mb-10" style={{ color: "hsl(var(--chalk-white))" }}>
            HERE'S HOW IT WORKS
          </h2>
          <ol style={{ borderTop: "1px solid hsl(var(--void-light))" }}>
            {steps.map((s, i) => (
              <li
                key={i}
                className="grid sm:grid-cols-[150px_1fr] gap-2 sm:gap-8 py-7"
                style={{ borderBottom: "1px solid hsl(var(--void-light))" }}
              >
                <div>
                  <p className="font-display text-4xl leading-none" style={{ color: "hsl(var(--neon-green))" }}>{i + 1}</p>
                  <p className="font-mono text-xs tracking-widest uppercase mt-2" style={{ color: "hsl(var(--chalk-white) / 0.7)" }}>
                    {s.when}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-3xl mb-2" style={{ color: "hsl(var(--chalk-white))" }}>{s.title}</h3>
                  <p className="font-mono text-base leading-relaxed max-w-2xl" style={{ color: "hsl(var(--chalk-white) / 0.88)" }}>
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p
            className="font-mono text-lg leading-relaxed max-w-3xl mt-10 pl-5"
            style={{ borderLeft: "4px solid hsl(var(--neon-orange))", color: "hsl(var(--chalk-white))" }}
          >
            The plans are totally personalised. I'm not the type of coach to use any templates. They'll help work around real-life facilities and someone's goals, and also help them rehab any injuries.
          </p>
        </div>
      </section>

      {/* ── TERMS LINK ── */}
      <section className="py-10" style={{ backgroundColor: "hsl(var(--void-black))" }}>
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-sm" style={{ color: "hsl(var(--chalk-white) / 0.7)" }}>
            14-day cooling-off. Use it within 6 months. Nothing is sent without your OK.
          </p>
          <button type="button" onClick={() => setTermsOpen(true)} className="btn-outline-neon text-xs px-5 py-2">
            READ THE GIFT TERMS
          </button>
        </div>
      </section>

      <footer
        className="py-8 text-center"
        style={{ backgroundColor: "hsl(var(--void-dark))", borderTop: "1px solid hsl(var(--void-light))" }}
      >
        <div className="font-mono text-xs" style={{ color: "hsl(var(--chalk-white) / 0.5)" }}>
          © {new Date().getFullYear()} Kaizen Climbing Coaching. All rights reserved.{" "}
          <button type="button" onClick={() => setTermsOpen(true)} className="underline" style={{ color: "hsl(var(--neon-green))" }}>
            Gift terms
          </button>
          . Payments by Stripe.
        </div>
      </footer>

      {/* ── TERMS POPUP ── */}
      <Dialog open={termsOpen} onOpenChange={setTermsOpen}>
        <DialogContent
          className="max-w-2xl max-h-[85vh] overflow-y-auto"
          style={{
            backgroundColor: "hsl(var(--void-dark))",
            border: "2px solid hsl(var(--neon-green))",
            color: "hsl(var(--chalk-white))",
          }}
        >
          <DialogHeader>
            <DialogTitle className="font-display text-4xl" style={{ color: "hsl(var(--chalk-white))" }}>
              Gift terms
            </DialogTitle>
            <DialogDescription className="sr-only">Terms for Kaizen Climbing Christmas gifts</DialogDescription>
          </DialogHeader>
          <div className="p-5 my-2" style={{ backgroundColor: "hsl(var(--void-mid))", borderLeft: "4px solid hsl(var(--neon-orange))" }}>
            <p className="font-display text-xl mb-2" style={{ color: "hsl(var(--neon-orange))" }}>THE SHORT VERSION</p>
            <p className="font-mono text-sm leading-relaxed">
              You can cancel for a full refund within 14 days of buying. The gift can be used for 6 months after Christmas Day. I won't email the person you're buying for until you've approved the message.
            </p>
          </div>
          <Accordion type="single" collapsible>
            {terms.map((t, i) => (
              <AccordionItem key={i} value={`t${i}`} style={{ borderColor: "hsl(var(--void-light))" }}>
                <AccordionTrigger className="font-display text-xl uppercase tracking-wide text-left hover:no-underline">
                  {t.q}
                </AccordionTrigger>
                <AccordionContent className="space-y-3 font-mono text-sm leading-relaxed" style={{ color: "hsl(var(--chalk-white) / 0.88)" }}>
                  {t.a.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </DialogContent>
      </Dialog>
    </main>
  );
};

export default GiftsPage;
