"use client";

import { useEffect, useRef, useState } from "react";
import { home } from "./homepage-data";
import AnimatedHeading from "./AnimatedHeading";
import styles from "./HomePage.module.css";

type PhotoData = { src: string; alt: string };
type TeacherProfile = {
  name: string;
  role: string;
  specialty: string;
  quote: string;
  photo: PhotoData;
};

const heroPhotos: PhotoData[] = [
  {
    src: "/assets/images/img_13.jpeg",
    alt: "Gurukul Olympiad School campus entrance and grounds",
  },
  {
    src: "/assets/images/img_11.jpeg",
    alt: "Students learning on computers in a school computer lab",
  },
  {
    src: "/assets/images/img_6.jpeg",
    alt: "Students taking part in an outdoor sports activity at school",
  },
];
const c = home.copy as Record<string, string>;

function Photo({ photo, className = "", eager = false }: {
  photo: PhotoData; className?: string; eager?: boolean;
}) {
  return <img className={className} src={photo.src} alt={photo.alt}
    loading={eager ? "eager" : "lazy"} decoding="async" />;
}

function Arrow() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none"
    stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M4 12h15M13 5l7 7-7 7" />
  </svg>;
}

function Sparkle() {
  return <svg viewBox="0 0 32 32" width="28" height="28" fill="none"
    stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M16 2l3.5 10.5L30 16l-10.5 3.5L16 30l-3.5-10.5L2 16l10.5-3.5L16 2Z" />
  </svg>;
}

function Action({ children, href, outline = false }: {
  children: React.ReactNode; href: string; outline?: boolean;
}) {
  return <a className={outline ? styles.outlineButton : styles.button} href={href}>
    {children}<Arrow />
  </a>;
}

function Heading({ eyebrow, title, center = false }: {
  eyebrow: string; title: string; center?: boolean;
}) {
  return <header className={center ? styles.centerHeading : styles.heading}>
    <p className={styles.eyebrow}>{eyebrow}</p><AnimatedHeading as="h2">{title}</AnimatedHeading>
  </header>;
}

function CountUp({ value }: { value: string }) {
  const [counts, setCounts] = useState(() => (value.match(/\d+/g) ?? []).map(() => 0));
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const targets = value.match(/\d+/g)?.map(Number) ?? [];
    const duration = 1800;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const element = counter.current;
    if (!element) return;

    let startTime: number | null = null;
    let frame = 0;

    function tick(now: number) {
      if (startTime === null) startTime = now;
      const progress = reduceMotion ? 1 : Math.min(1, (now - startTime) / duration);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCounts(targets.map(target => Math.floor(target * easedProgress)));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        frame = window.requestAnimationFrame(tick);
      }
    }, { threshold: 0.35 });
    observer.observe(element);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [value]);

  let digitIndex = 0;
  const displayedValue = value.replace(/\d+/g, () => String(counts[digitIndex++] ?? 0));

  return <>
    <span ref={counter} aria-hidden="true">{displayedValue}</span>
    <span className={styles.srOnly}>{value}</span>
  </>;
}

function TeacherCarousel({ teachers }: { teachers: TeacherProfile[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const carousel = useRef<HTMLDivElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const teacher = teachers[activeIndex];

  useEffect(() => {
    const element = carousel.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isDragging || teachers.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setActiveIndex(current => (current + 1) % teachers.length);
    }, 8000);
    return () => window.clearInterval(interval);
  }, [activeIndex, isDragging, isVisible, teachers.length]);

  function move(direction: -1 | 1) {
    setActiveIndex(current => (current + direction + teachers.length) % teachers.length);
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("button")) return;
    pointerStartX.current = event.clientX;
    setIsDragging(true);
    if (event.pointerType === "mouse") event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    const startX = pointerStartX.current;
    pointerStartX.current = null;
    setIsDragging(false);
    if (startX === null) return;
    const distance = event.clientX - startX;
    if (Math.abs(distance) > 48) move(distance < 0 ? 1 : -1);
  }

  return (
    <div
      ref={carousel}
      className={isDragging ? [styles.teacherCarousel, styles.teacherCarouselDragging].join(" ") : styles.teacherCarousel}
      role="region"
      aria-roledescription="carousel"
      aria-label="Meet our teachers"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => { pointerStartX.current = null; setIsDragging(false); }}
    >
      <div className={styles.teacherPhoto}>
        <Photo key={teacher.photo.src} photo={teacher.photo} eager />
      </div>
      <div className={styles.teacherContent} aria-live="off">
        <div className={styles.teacherSlideText} key={activeIndex}>
          <div>
            <AnimatedHeading as="h2">{teacher.name}</AnimatedHeading>
            <p className={styles.teacherRole}>{teacher.role}</p>
            <p className={styles.teacherSpecialty}>({teacher.specialty})</p>
          </div>
          <blockquote>“{teacher.quote}”</blockquote>
        </div>
        <div className={styles.teacherControls}>
          <span className={styles.teacherCount} aria-label={`Teacher ${activeIndex + 1} of ${teachers.length}`}>
            {String(activeIndex + 1).padStart(2, "0")} <span aria-hidden="true">/</span> {String(teachers.length).padStart(2, "0")}
          </span>
          <button type="button" className={[styles.teacherArrow, styles.teacherArrowPrevious].join(" ")} onClick={() => move(-1)} aria-label="Previous teacher">
            <Arrow />
          </button>
          <button type="button" className={styles.teacherArrow} onClick={() => move(1)} aria-label="Next teacher">
            <Arrow />
          </button>
        </div>
      </div>
    </div>
  );
}

function GalleryTile({ photo, index, onOpen }: {
  photo: PhotoData;
  index: number;
  onOpen: (photo: PhotoData, trigger: HTMLButtonElement) => void;
}) {
  const wide = index === 0 || index === 5;
  return (
    <button
      type="button"
      className={wide ? [styles.galleryTile, styles.galleryWide].join(" ") : styles.galleryTile}
      onClick={event => onOpen(photo, event.currentTarget)}
      aria-label={`Enlarge school-life photograph ${index + 1}`}
    >
      <Photo photo={photo} />
    </button>
  );
}

const values = ["Be curious", "Be kind", "Be brave", "Sixteen to a class",
  "Outdoors every day", "Music for all", "Ages 4–11"];

export default function MainPage() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<PhotoData | null>(null);
  const [heroPhotoIndex, setHeroPhotoIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);

  useEffect(() => {
    const element = hero.current;
    if (!element) return;
    const media = window.matchMedia("(min-width: 1200px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    function update() {
      frame = 0;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight);
      const progress = media.matches ? Math.min(1, Math.max(0, -rect.top / distance)) : 0;
      element.style.setProperty("--hero-progress", String(progress));
      const nextPhotoIndex = Math.min(heroPhotos.length - 1, Math.floor(progress * 4));
      setHeroPhotoIndex(current => current === nextPhotoIndex ? current : nextPhotoIndex);
    }
    function schedule() { if (!frame) frame = window.requestAnimationFrame(update); }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
    };
  }, []);

  const filteredClubs = home.clubs.filter(club => category === "All" || club.category === category);

  function openPhoto(photo: PhotoData, trigger: HTMLButtonElement) {
    lastTrigger.current = trigger;
    setSelected(photo);
  }

  return (
    <div className={styles.home}>
      <section className={styles.hero} ref={hero} aria-labelledby="home-title">
        <div className={styles.heroStage}>
          <div className={styles.heroTop}>
            <div className={styles.heroMedia}>
              <Photo key={heroPhotos[heroPhotoIndex].src} photo={heroPhotos[heroPhotoIndex]} eager />
              <span className={styles.photoLabel}>A little school. A big childhood.</span>
            </div>
            <div className={styles.heroContent}>
              <p className={styles.eyebrow}>{c.Tagline}</p>
              <AnimatedHeading as="h1" id="home-title" hero>{c.HeroHeading}</AnimatedHeading>
              <p className={styles.heroIntro}>{c["Hero Intro"]}</p>
              <div className={styles.heroFacts}>
                {[1,2,3].map(i => <div key={i}>
                  <AnimatedHeading as="h2">{c[("Fact " + i) as keyof typeof c]}</AnimatedHeading>
                  <p>{c[("Fact " + i + " Text") as keyof typeof c]}</p>
                </div>)}
              </div>
            </div>
          </div>
          <div className={styles.heroBottom}>
            <figure className={styles.heroQuote}>
              <blockquote>{c["Hero Quote"]}</blockquote><figcaption>{c["Hero Quote Name"]}</figcaption>
            </figure>
            <a href="#visit" className={styles.heroVisit}>Book a visit <Arrow /></a>
            <a href="#welcome" className={styles.heroExplore}>About GOS <Arrow /></a>
          </div>
        </div>
      </section>

      <aside className={styles.values} aria-label="Our values">
        <div className={styles.valuesTrack}>
          {[0,1].map(repeat => <div className={styles.valuesGroup} key={repeat} aria-hidden={repeat === 1}>
            {values.map(value => <span key={value}>{value}<Sparkle /></span>)}
          </div>)}
        </div>
      </aside>

      <section id="welcome" className={styles.welcome}>
        <div className={styles.container}>
          <div className={styles.welcomePanel}>
            <div className={styles.headPortrait}><Photo photo={home.head} /></div>
            <div className={styles.welcomeCopy}>
              <p className={styles.eyebrow}>{c["Welcome Eyebrow"]}</p>
              <AnimatedHeading as="h2">{c["Welcome Heading"]}</AnimatedHeading>
              <p>{c["Welcome Text"]}</p>
              <div className={styles.signature}>
                              <a className={styles.textLinkButtons} href="mailto:office@satchelhill.school">Our Story </a>
                              <a className={styles.textLinkButtons} href="mailto:office@satchelhill.school">Explore our Campuses</a>

               </div>
            </div>
          </div>
          {/* <p className={styles.statement}>{c.Statement}</p> */}
          {/* <Heading eyebrow="Our" title="Learning paths" center /> */}
          <div className={styles.learningGrid}>
            {home.years.map(year => <article className={styles.learningCard} key={year.slug}>
              <h3><CountUp value={year.title} /></h3><p>{year.text}</p>
            </article>)}
          </div>
          <div className={styles.centerAction}><Action href="#visit" outline>Find out more</Action></div>
        </div>
      </section>

      <section className={styles.why}>
        <div className={styles.container}>
          <div className={styles.whyPaper}>
            <Heading eyebrow={""} title={c["Why Heading"]} center />
            <div className={styles.whyGrid}>
              {[1,2,3,4,5,6].map(i => <article key={i}>
                {/* <span className={styles.reasonNumber}>{`00${i}//`}</span> */}
                <AnimatedHeading as="h3">{c[("Why " + i) as keyof typeof c]}</AnimatedHeading>
                <p>{c[("Why " + i + " Text") as keyof typeof c]}</p>
              </article>)}
            </div>
            <p className={styles.inspection}>{c["Inspection Line"]}</p>
          </div>
        </div>
      </section>


      {/* //About section */}
      {/* <section className={styles.section}>
        <div className={[styles.container,styles.storyGrid].join(" ")}>
          <div className={styles.storyIntro}>
            <Heading eyebrow="About the school" title="Uncover the story that shapes every school day" />
            <p>From eleven pupils and a pony in 1931 to two hundred and forty curious children today — the house, the woods and the values haven’t changed much.</p>
            <Action href="#visit" outline>Meet Satchel Hill</Action>
          </div>
          <div className={styles.storyCards}>
            {home.stories.map((story,index) => <article className={styles.storyCard} key={story.title}>
              <Photo photo={story.photo} />
              <div><span className={styles.storyNumber}>0{index+1}</span><h3>{story.title}</h3><p>{story.text}</p></div>
            </article>)}
          </div>
        </div>
      </section> */}

      {/* Clubs section */}
      {/* <section className={styles.clubs}>
        <div className={styles.container}>
          <Heading eyebrow="After the bell" title="Clubs & activities" center />
          <div className={styles.filters} role="group" aria-label="Filter clubs by category">
            {["All","Sport","Music","Arts","Outdoors","STEM"].map(value => (
              <button type="button" aria-pressed={category === value}
                className={category === value ? styles.filterActive : styles.filter}
                key={value} onClick={() => setCategory(value)}>{value}</button>
            ))}
          </div>
          <p className={styles.srOnly} aria-live="polite">{filteredClubs.length} clubs shown</p>
          <div className={styles.clubGrid}>
            {filteredClubs.map(club => <article className={styles.clubCard} key={club.slug}>
              <Photo photo={club.photo} />
              <p className={styles.category}>{club.category}</p><h3>{club.title}</h3>
              <p>{club.text}</p><p className={styles.clubTime}>{club.day} · {club.time}<br />{club.years}</p>
            </article>)}
          </div>
          <div className={styles.centerAction}><Action href="#visit" outline>Ask us about clubs</Action></div>
        </div>
      </section> */}

      <section id="results" className={styles.results}>
        <div className={styles.container}>
          <TeacherCarousel teachers={home.teachers as TeacherProfile[]} />
        </div>
      </section>

      {/* daily activivity section */}
      {/* <section id="day" className={styles.day}>
        <div className={[styles.container,styles.dayGrid].join(" ")}>
          <div className={styles.dayIntro}>
            <Heading eyebrow={c["Day Eyebrow"]} title={c["Day Heading"]} />
            <nav aria-label="School day schedule" className={styles.dayTimes}>
              {home.day.map((step,index) => <a href={"#day-" + index} key={step.time}><span>{step.time}</span>{step.title}</a>)}
            </nav>
          </div>
          <div className={styles.dayCards}>
            {home.day.map((step,index) => <article id={"day-" + index} key={step.time} className={styles.dayCard}>
              <Photo photo={{...step.photo,alt:step.title + " at Satchel Hill School"}} />
              <div><p className={styles.eyebrow}>{step.time}</p><h3>{step.title}</h3><p>{step.text}</p></div>
            </article>)}
          </div>
        </div>
      </section> */}

      <section className={styles.newsSection}>
        <div className={styles.newsContainer}>
          <header className={styles.newsHeading}>
            <p className={styles.newsEyebrow}><Sparkle />News &amp; events</p>
            <AnimatedHeading as="h2">Latest news and upcoming events</AnimatedHeading>
          </header>
          <div className={styles.newsGrid}>
            {home.news.map(article => <article className={styles.newsCard} key={article.slug}>
              <div className={styles.newsImage}>
                <Photo photo={article.photo} />
                <a className={styles.readStory} href="#visit">Read the story <Arrow /></a>
              </div>
              <div className={styles.newsBody}>
                <div className={styles.newsMeta}>
                  <span className={styles.newsCategory}><Sparkle />{article.category}</span>
                  <time dateTime={article.date}>{new Intl.DateTimeFormat("en-GB", {
                    day:"numeric",month:"long",year:"numeric",timeZone:"UTC"
                  }).format(new Date(article.date))}</time>
                </div>
                <AnimatedHeading as="h3">{article.title}</AnimatedHeading>
              </div>
            </article>)}
          </div>
          <a href="#visit" className={styles.newsBanner}>Browse all news &amp; events <Arrow /></a>
        </div>
      </section>

      <section id="gallery" className={styles.gallerySection}>
        <div className={styles.container}>
          <div className={styles.gallery}>
            {home.gallery.slice(0, 3).map((photo, index) => (
              <GalleryTile key={photo.src} photo={photo} index={index} onOpen={openPhoto} />
            ))}
            <div className={styles.galleryFeature}>
              <span className={styles.galleryBadge}><Sparkle />{c["Gallery Eyebrow"]}</span>
              <AnimatedHeading as="h2">{c["Gallery Heading"]}</AnimatedHeading>
              <a className={styles.galleryLink} href="#day">Explore school life <Arrow /></a>
            </div>
            {home.gallery.slice(3).map((photo, index) => (
              <GalleryTile key={photo.src} photo={photo} index={index + 3} onOpen={openPhoto} />
            ))}
          </div>
        </div>
      </section>

      {/* <section className={styles.reviews}>
        <div className={styles.container}>
          <Heading eyebrow={c["Reviews Eyebrow"]} title={c["Reviews Heading"]} center />
          <div className={styles.reviewGrid}>
            {home.reviews.map(review => <figure className={styles.review} key={review.name}>
              <blockquote>“{review.quote}”</blockquote>
              <figcaption><Photo photo={review.photo} /><div><strong>{review.name}</strong><span>{review.relation}</span></div></figcaption>
            </figure>)}
          </div>
          <div className={styles.centerAction}><Action href="#visit">Come and meet us</Action></div>
        </div>
      </section> */}

      <section id="faq" className={styles.section}>
        <div className={[styles.container,styles.faqGrid].join(" ")}>
          <div><Heading eyebrow={c["FAQ Eyebrow"]} title={c["FAQ Heading"]} />
            <p>Can’t find what you’re looking for? Our admissions team is always happy to help.</p>
            <a className={styles.textLink} href={"mailto:" + c.Email}>Ask a question <Arrow /></a>
          </div>
          <div className={styles.faq}>
            {home.faq.map(item => <details key={item.question}>
              <summary>{item.question}<span aria-hidden="true" className={styles.plus} /></summary>
              <p>{item.answer}</p>
            </details>)}
          </div>
        </div>
      </section>

      <section id="visit" className={styles.visit}>
        <div className={styles.container}>
          <div className={styles.visitCard}>
            <div><p className={styles.eyebrow}>{c["CTA Eyebrow"]}</p>
              <AnimatedHeading as="h2">{c["CTA Heading"]}</AnimatedHeading><p>{c["CTA Text"]}</p>
              <div className={styles.visitActions}>
                <Action href={"mailto:" + c.Email + "?subject=School%20visit%20enquiry"}>Apply Now</Action>
                {/* <Action href={"tel:" + c.Phone.replace(/\s/g,"")} outline>Call the school</Action> */}
              </div>
            </div>
            <Photo photo={home.cta} />
          </div>
        </div>
      </section>

      <dialog ref={dialog} className={styles.lightbox} aria-label="School-life photograph"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onClose={() => { setSelected(null); lastTrigger.current?.focus(); }}>
        <button type="button" className={styles.lightboxClose}
          onClick={() => dialog.current?.close()} aria-label="Close photograph" autoFocus>Close</button>
        {selected && <Photo photo={selected} eager />}
      </dialog>
    </div>
  );
}