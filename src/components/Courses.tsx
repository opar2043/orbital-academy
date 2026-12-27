import Image from "next/image";
import bannerDark from "@/assets/orbital-img.png";
import bannerLight from "@/assets/orbital-img2.jpeg";
import { whatsappLink } from "@/content/site";
import { BrandIcon } from "./BrandIcon";
import { ButtonLink } from "./ButtonLink";

// Based on the academy's banners. The owner has since confirmed that regular
// classes run from class six to intermediate, so this list is newer than them.
const courses = [
  {
    title: "ইন্টারমিডিয়েট (একাদশ-দ্বাদশ)",
    note: "সকল বিষয় একসাথে",
    items: ["বিজ্ঞান", "মানবিক", "ব্যবসায় শিক্ষা"],
  },
  {
    title: "স্কুল পর্যায়",
    items: ["ষষ্ঠ থেকে দশম শ্রেণির সকল বিষয়", "অষ্টম শ্রেণির বৃত্তি কোচিং"],
  },
  {
    title: "শিশু ও দক্ষতা",
    items: ["শিশুদের অ্যাবাকাস কোচিং", "কিডস স্পোকেন ইংলিশ", "সুন্দর হাতের লেখা প্রশিক্ষণ"],
  },
  {
    title: "ভর্তি কোচিং",
    items: ["জাতীয় বিশ্ববিদ্যালয় ভর্তি কোচিং", "নার্সিং ভর্তি কোচিং"],
  },
  {
    title: "ভাষা ও আধুনিক দক্ষতা",
    items: ["আইইএলটিএস (IELTS)", "জাপানি ভাষা", "এআই (AI)"],
  },
  {
    title: "চাকরির ইন্টারভিউ কোচিং",
    items: [
      "বিসিএস (প্রিলিমিনারি)",
      "পিএসসি (নন ক্যাডার)",
      "শিক্ষক নিবন্ধন (NTRCA)",
      "প্রাথমিক সহকারী ও প্রধান শিক্ষক নিয়োগ",
      "ব্যাংক জব ও অন্যান্য সরকারি চাকরি",
    ],
  },
];

const bannerAlt =
  "অরবিটাল একাডেমির ব্যানার: একাদশ-দ্বাদশ শ্রেণির সকল বিষয় একসাথে, সঙ্গে অন্যান্য কোর্সের তালিকা";
const bannerSizes = "(min-width: 1200px) 1136px, 100vw";

export function Courses() {
  return (
    <section id="courses" className="section" aria-labelledby="courses-title">
      <div className="container">
        <h2 id="courses-title">কোর্সসমূহ</h2>
        <p className="lead">
          স্কুল-কলেজের পড়া থেকে ভাষা, এআই, ভর্তি ও চাকরির প্রস্তুতি, আপনার প্রয়োজনের কোর্সটি বেছে নিন।
        </p>
        {/* CSS shows the banner that matches the theme; the hidden one is not downloaded. */}
        <div className="course-banner">
          <Image src={bannerLight} alt={bannerAlt} className="banner-light" sizes={bannerSizes} />
          <Image src={bannerDark} alt={bannerAlt} className="banner-dark" sizes={bannerSizes} />
        </div>
        <ul className="courses">
          {courses.map((course) => (
            <li key={course.title}>
              <h3>{course.title}</h3>
              {course.note && <p className="course-note">{course.note}</p>}
              <ul className="course-items">
                {course.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <ButtonLink
          href={whatsappLink("আসসালামু আলাইকুম। অরবিটাল একাডেমির কোর্স, ফি ও সময়সূচি জানতে চাই।")}
        >
          <BrandIcon name="whatsapp" />
          ফি ও সময়সূচি জানুন
        </ButtonLink>
      </div>
    </section>
  );
}
