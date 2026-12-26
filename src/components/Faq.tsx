import { facebookGroup, facebookPage, site, whatsappGreeting } from "@/content/site";
import { Accordion } from "./Accordion";
import { TextLink } from "./TextLink";

const items = [
  {
    question: "একাডেমিটি কোথায়?",
    answer: (
      <p>
        {site.address}। <TextLink href={site.map}>ম্যাপে দেখুন</TextLink>
      </p>
    ),
  },
  {
    question: "কীভাবে যোগাযোগ করব?",
    answer: (
      <p>
        ফোন করুন <TextLink href={`tel:${site.phones[0].e164}`}>{site.phones[0].label}</TextLink> বা{" "}
        <TextLink href={`tel:${site.phones[1].e164}`}>{site.phones[1].label}</TextLink> নম্বরে,{" "}
        <TextLink href={whatsappGreeting}>হোয়াটসঅ্যাপে</TextLink> মেসেজ দিন, অথবা ইমেইল করুন{" "}
        <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink> ঠিকানায়।
      </p>
    ),
  },
  {
    question: "সরাসরি গিয়ে দেখা যাবে?",
    answer: <p>হ্যাঁ, একবার সরাসরি ঘুরে যান, আপনাকে স্বাগতম।</p>,
  },
  {
    question: "কোন কোন ক্লাস পড়ানো হয়? ফি ও সময়সূচি কী?",
    answer: (
      <p>
        ষষ্ঠ শ্রেণি থেকে ইন্টারমিডিয়েট পর্যন্ত সকল বিষয়, বৃত্তি, ভর্তি ও চাকরির প্রস্তুতিসহ সব কোর্সের তালিকা{" "}
        <TextLink href="#courses">কোর্সসমূহ</TextLink> অংশে আছে। ফি ও সময়সূচির সর্বশেষ তথ্য জানতে{" "}
        <TextLink href={whatsappGreeting}>হোয়াটসঅ্যাপে মেসেজ করুন</TextLink>।
      </p>
    ),
  },
  {
    question: "একাডেমির আপডেট কোথায় পাব?",
    answer: (
      <p>
        আমাদের <TextLink href={facebookPage}>ফেসবুক পেজ</TextLink> ও{" "}
        <TextLink href={facebookGroup}>ফেসবুক গ্রুপে</TextLink>।
      </p>
    ),
  },
];

export function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container split">
        <h2 id="faq-title">সাধারণ প্রশ্নোত্তর</h2>
        <Accordion items={items} />
      </div>
    </section>
  );
}
