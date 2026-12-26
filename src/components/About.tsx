import { AirVent, CalendarDays, GraduationCap, MonitorPlay, Presentation, Smartphone } from "lucide-react";

const strengths = [
  {
    icon: GraduationCap,
    title: "অভিজ্ঞ শিক্ষক",
    text: "অভিজ্ঞ শিক্ষকের কাছে প্রতিটি বিষয় বুঝে পড়া।",
  },
  {
    icon: MonitorPlay,
    title: "মাল্টিমিডিয়াভিত্তিক শিক্ষা",
    text: "ছবি, ভিডিও ও উপস্থাপনার সাহায্যে কঠিন বিষয়ও সহজে বোঝা যায়।",
  },
  {
    icon: Smartphone,
    title: "প্রযুক্তি ব্যবহারের দিকনির্দেশনা",
    text: "স্মার্টফোন ও প্রযুক্তিকে পড়াশোনার কাজে কীভাবে লাগাতে হয়, তার সঠিক পরামর্শ।",
  },
];

const facts = [
  { icon: CalendarDays, text: "সপ্তাহে ৬ দিন ক্লাস হয়" },
  { icon: Presentation, text: "স্মার্ট বোর্ডে ক্লাস পরিচালনা" },
  { icon: AirVent, text: "সম্পূর্ণ শীতাতপ নিয়ন্ত্রিত ক্লাসরুম" },
];

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container split">
        <div>
          <h2 id="about-title">আমাদের সম্পর্কে</h2>
          <p className="lead">
            বন্দরের শিক্ষার্থীরা যেন নিজের এলাকাতেই গুণগত শিক্ষা পায়, সেটাই অরবিটাল একাডেমির
            লক্ষ্য। এখানে পড়া বোঝানোর পাশাপাশি শেখার কাজে প্রযুক্তির সঠিক ব্যবহারও দেখানো হয়।
          </p>
          <ul className="facts">
            {facts.map(({ icon: Icon, text }) => (
              <li key={text}>
                <Icon size={24} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <ul className="strengths">
          {strengths.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <span className="strength-icon">
                <Icon size={26} aria-hidden="true" />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
