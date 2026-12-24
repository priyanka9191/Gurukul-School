import type { Metadata } from "next";
import styles from "./AboutPage.module.css";
import AnimatedHeading from "../AnimatedHeading";

export const metadata: Metadata = {
  title: "About us | Satchel Hill School",
  description:
    "Discover the people, history and values behind Satchel Hill School, a small school with a big heart.",
};

const milestones = [
  {
    year: "1931",
    title: "Two sisters, eleven pupils",
    text: "Margaret and Alice Hale open a school in their family home on Satchel Lane.",
  },
  {
    year: "1962",
    title: "The Great Hall",
    text: "Parents raise the money for a hall for assemblies, plays and wet-weather games.",
  },
  {
    year: "1999",
    title: "Into the woods",
    text: "The school buys the beech wood next door, and forest school begins.",
  },
  {
    year: "2024",
    title: "Science & music",
    text: "A new building with two science labs, a music school and practice rooms.",
  },
];

const values = [
  {
    icon: "🌱",
    title: "Our Foundation",
    text: "Gurukul Olympiad School in Ch. Sambhaji Nagar bridges ancient wisdom with contemporary teaching methodologies, creating a nurturing environment where every student's potential is unlocked.",
    tone: "peach",
  },
  {
    icon: "✨",
    title: "Every Child is Unique",
    text: "We acknowledge each student's uniqueness, adapting our teaching methods to best serve individual needs and potential.",
    tone: "blue",
  },
  {
    icon: "🎓",
    title: "Integrated Schooling and Coaching",
    text: "Our unique Schooling with Integrated Coaching (SWitCh) system combines regular schooling with competitive exam coaching, ensuring robust preparation without the typical stress.",
    tone: "yellow",
  },
  {
    icon: "🏆",
    title: "Jack of All, Master of At Least One",
    text: "We foster a wide range of skills in our students while emphasizing mastery in at least one area through a wealth of extracurricular activities, sports programs, and clubs.",
    tone: "peach",
  },
  {
    icon: "🚀",
    title: "Not Just a School, but a Career School",
    text: "Beyond academics, we prepare students for their future careers, equipping them with essential life skills and knowledge that extend beyond the classroom.",
    tone: "blue",
  },
  {
    icon: "🔺",
    title: "Golden Triangle Approach",
    text: "Students, Parents, and School working together in perfect harmony to create an ecosystem of collaborative learning and mutual growth.",
    tone: "yellow",
  },
];

const purposes = [
  {
    name: "Our Mission",
    icon: "🎯",
    text: "To empower students with knowledge, skills, and values that prepare them for global citizenship while preserving our rich cultural heritage. We are committed to nurturing well-rounded individuals who can thrive in an ever-changing world.",
  },
  {
    name: "Our Vision",
    icon: "🔭",
    text: "To be a beacon of academic excellence, fostering innovation, leadership, and social responsibility in every student. We envision a future where our graduates lead with integrity and make meaningful contributions to society.",
  },
];

const campuses = [
  {
    name: "City Campus",
    location: "City Center, Chhatrapati Sambhajinagar",
    size: "2.5 Acre Campus",
    grades: "Pre-nursery to Grade X",
    image:
      "https://www.gurukulschool.net/Images/2024/Campus/City/WhatsApp%20Image%202024-01-08%20at%2000.05.03_cdcc48c9.jpg",
    imageAlt: "City Campus school grounds",
  },
  {
    name: "Airport Campus",
    location: "Near Chhatrapati Sambhajinagar Airport",
    size: "10 Acre Campus",
    grades: "Grade I to Grade X",
    image: "https://www.gurukulschool.net/Images/2024/Campus/Airport/01.jpg",
    imageAlt: "Airport Campus school grounds",
  },
  {
    name: "Osmanpura Campus",
    location: "Osmanpura, Chhatrapati Sambhajinagar",
    size: "3.5 Acre Campus",
    grades: "",
    image:
      "https://www.gurukulschool.net/Images/2024/Campus/City/WhatsApp%20Image%202024-01-08%20at%2000.10.39_3b2c7b23.jpg",
    imageAlt: "Osmanpura Campus school grounds",
  },
];

function Sparkle() {
  return <span className={styles.sparkle} aria-hidden="true">✦</span>;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className={styles.eyebrow}><Sparkle />{children}</p>;
}

export default function AboutPage() {
  return (
    <main className={styles.about}>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroCopy}>
          <Eyebrow>About us</Eyebrow>
          <AnimatedHeading as="h1" id="about-title" hero>Redefining Education<br />for the Modern World</AnimatedHeading>
          <p>Ninety-five years of curious, kind and brave children — and a house on Gurukul School that still feels like home.</p>
        </div>
        <div className={styles.heroImage} role="img" aria-label="A red-brick country house surrounded by autumn trees">
          <span className={styles.heroStar} aria-hidden="true">☆</span>
        </div>
      </section>

      <section className={styles.headSection} aria-labelledby="head-title">
        <div className={styles.headGrid}>
          <div className={styles.headPortrait} role="img" aria-label="Dr. Satish Tambat, Chief Mentor and Principal" />
          <div className={styles.headCopy}>
            <Eyebrow>From the Chief Mentor</Eyebrow>
            <AnimatedHeading as="h2" id="head-title">A message from our<br className={styles.desktopBreak} /> Chief Mentor.</AnimatedHeading>
            <p className={styles.lead}>Each new day presents fresh challenges, and as the future approaches us at breakneck speed, we must face it with courage and determination. It is with great pleasure that I welcome you to Gurukul Olympiad School, an institution that is progressive and dedicated to delivering quality education while upholding the esteemed values and traditions of the Gurukul system.</p>
            <p>Alongside serving as Chief Mentor &amp; Principal, Dr. Satish Tambat is an Expert Career Counsellor.</p>
            <div className={styles.signature}>Dr. Satish Tambat<span>Chief Mentor &amp; Principal</span></div>
          </div>
        </div>
      </section>

      <section className={styles.statement} aria-label="Our purpose">
        <p>We want every child to leave GOS knowing what they love, how to work hard at it, and how to be kind along the way.</p>
      </section>

      <section className={styles.campusesSection} aria-labelledby="campuses-title">
        <header className={styles.sectionHeading}>
          <Eyebrow>Find us</Eyebrow>
          <AnimatedHeading as="h2" id="campuses-title">Three campuses, one community</AnimatedHeading>
          <p>Explore the place where your child’s next chapter begins.</p>
        </header>
        <div className={styles.campusGrid}>
          {campuses.map((campus) => (
            <article className={styles.campusCard} key={campus.name}>
              <div
                className={styles.campusImage}
                role="img"
                aria-label={campus.imageAlt}
              >
                <span
                  className={styles.campusPhoto}
                  aria-hidden="true"
                  style={{ backgroundImage: `url("${campus.image}")` }}
                />
              </div>
              <div className={styles.campusCopy}>
                <span className={styles.campusLabel}>Gurukul Olympiad School</span>
                <AnimatedHeading as="h3">{campus.name}</AnimatedHeading>
                <p className={styles.campusLocation}>{campus.location}</p>
                <div className={styles.campusDetails}>
                  <span>{campus.size}</span>
                  {campus.grades && <span>{campus.grades}</span>}
                </div>
                <button className={styles.campusButton} type="button">
                  Explore now <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.valuesSection} aria-labelledby="values-title">
        <header className={styles.sectionHeading}>
          <Eyebrow>Our approach</Eyebrow>
          <AnimatedHeading as="h2" id="values-title">A foundation for every learner</AnimatedHeading>
        </header>
        <div className={styles.valuesGrid}>
          {values.map((value) => (
            <article className={`${styles.valueCard} ${styles[value.tone]}`} key={value.title}>
              <span className={styles.valueIcon} aria-hidden="true">{value.icon}</span>
              <AnimatedHeading as="h3">{value.title}</AnimatedHeading>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.purposeSection} aria-labelledby="purpose-title">
        <header className={styles.sectionHeading}>
          <Eyebrow>Our purpose</Eyebrow>
          <AnimatedHeading as="h2" id="purpose-title">Our Mission &amp; Vision</AnimatedHeading>
          <p>Our mission and vision form the foundation of everything we do at Gurukul Olympiad School.</p>
        </header>
        <div className={styles.purposeGrid}>
          {purposes.map((purpose) => (
            <article className={styles.purposeCard} key={purpose.name}>
              <span className={styles.purposeIcon} aria-hidden="true">{purpose.icon}</span>
              <div className={styles.purposeCopy}>
                <AnimatedHeading as="h3">{purpose.name}</AnimatedHeading>
                <p>{purpose.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

    </main>
  );
}
