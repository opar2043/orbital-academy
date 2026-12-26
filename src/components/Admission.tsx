// Proposed admission flow: the owner still has to confirm these steps.
const steps = [
  { title: "মেসেজ বা কল করুন", text: "হোয়াটসঅ্যাপে লিখুন অথবা সরাসরি ফোন করুন।" },
  { title: "একাডেমি ঘুরে দেখুন", text: "একবার সরাসরি এসে একাডেমির পরিবেশ দেখে নিন।" },
  { title: "ক্লাস ও ব্যাচ বেছে নিন", text: "আপনার জন্য মানানসই ক্লাস ও ব্যাচ ঠিক করুন।" },
  { title: "ভর্তি হয়ে ক্লাস শুরু করুন", text: "ভর্তি শেষ করে নিয়মিত ক্লাসে যোগ দিন।" },
];

const banglaDigits = ["১", "২", "৩", "৪"];

export function Admission() {
  return (
    <section id="admission" className="section" aria-labelledby="admission-title">
      <div className="container">
        <h2 id="admission-title">কীভাবে ভর্তি হবেন</h2>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="step-number" aria-hidden="true">
                {banglaDigits[index]}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
