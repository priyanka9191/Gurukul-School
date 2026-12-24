import Link from "next/link";
import { cacheLife } from "next/cache";
import styles from "./Footer.module.css";

const campuses = [
  {
    name: "City Campus",
    address: "Besides Shahanoorwadi Railway Bridge, Chhatrapati Sambhajinagar",
    phones: ["9373937363", "9372937242"],
  },
  {
    name: "Airport Campus",
    address: "Behind Airport, Old Beed Road, Chhatrapati Sambhajinagar",
    phones: ["7773937370", "7773937376"],
  },
  {
    name: "Osmanpura Campus",
    address:
      "Railway Station Rd, next to Govt. Engineering College, Rachanakar Colony, New Usmanpura, Chhatrapati Sambhajinagar",
    phones: ["9922866123"],
  },
];

const schoolLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Admissions", href: "https://www.gurukulschool.net/admissions" },
  {
    label: "Mandatory Public Disclosure",
    href: "https://www.gurukulschool.net/mandatory-disclosure",
  },
];

async function getCopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const copyrightYear = await getCopyrightYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerMain}>
        <section className={styles.campusColumn} aria-labelledby="footer-campuses">
          <p className={styles.eyebrow}>Find us</p>
          <h2 id="footer-campuses">Our campuses</h2>
          <div className={styles.campusList}>
            {campuses.map((campus) => (
              <address className={styles.campus} key={campus.name}>
                <h3>Gurukul Olympiad School, {campus.name}</h3>
                <p>{campus.address}</p>
                <p className={styles.phoneList}>
                  <strong>Mob.</strong>{" "}
                  {campus.phones.map((phone, index) => (
                    <span key={phone}>
                      {index > 0 && " / "}
                      <a href={`tel:${phone}`}>{phone}</a>
                    </span>
                  ))}
                </p>
              </address>
            ))}
          </div>
        </section>

        <div className={styles.linkColumn}>
          <nav className={styles.schoolLinks} aria-label="School links">
            <h2>Explore</h2>
            {schoolLinks.map((item) =>
              item.href.startsWith("/") ? (
                <Link href={item.href} key={item.label}>{item.label}</Link>
              ) : (
                <a href={item.href} key={item.label}>{item.label}</a>
              ),
            )}
          </nav>

          <section className={styles.careers} aria-labelledby="footer-careers">
            <h2 id="footer-careers">Careers</h2>
            <p>Join our team</p>
            <a className={styles.careerButton} href="https://www.gurukulschool.net/careers">
              Explore Opportunities <span aria-hidden="true">→</span>
            </a>
          </section>

          <nav className={styles.community} aria-label="Join the community">
            <h2>Join the community</h2>
            <div className={styles.socialLinks}>
              <a href="https://www.facebook.com/gurukulolympiadschool" aria-label="Facebook">
                f
              </a>
              <a href="https://www.youtube.com/@gurukulolympiadschool" aria-label="YouTube">
                ▶
              </a>
              <a href="https://www.instagram.com/gurukulolympiadschool" aria-label="Instagram">
                ◎
              </a>
            </div>
          </nav>
        </div>

        <section className={styles.contactColumn} aria-labelledby="footer-contact">
          <p className={styles.eyebrow}>We’d love to hear from you</p>
          <h2 id="footer-contact">Send us a message</h2>
          <form className={styles.contactForm}>
            <div className={styles.nameFields}>
              <label>
                <span className={styles.srOnly}>First name</span>
                <input name="firstName" autoComplete="given-name" placeholder="First Name" />
              </label>
              <label>
                <span className={styles.srOnly}>Last name</span>
                <input name="lastName" autoComplete="family-name" placeholder="Last Name" />
              </label>
            </div>
            <label>
              <span className={styles.srOnly}>Email</span>
              <input name="email" type="email" autoComplete="email" placeholder="Email" />
            </label>
            <label>
              <span className={styles.srOnly}>Subject</span>
              <input name="subject" placeholder="Subject" />
            </label>
            <label>
              <span className={styles.srOnly}>Message</span>
              <textarea name="message" placeholder="Leave us a message..." rows={4} />
            </label>
            <button type="button" className={styles.submitButton} disabled>
              Submit
            </button>
            <p className={styles.formNote}>Please call your nearest campus to send an enquiry.</p>
          </form>
        </section>
      </div>

      <div className={styles.footerBottom}>
        <Link className={styles.brand} href="/" aria-label="Gurukul Olympiad School home">
          <span className={styles.brandMark} aria-hidden="true">G</span>
          <span>Gurukul Olympiad School</span>
        </Link>
        <p>© {copyrightYear} Gurukul Olympiad School. All rights reserved.</p>
        <a href="https://www.gurukulschool.net/">gurukulschool.net</a>
        <span>Powered and secured by StartupSurge</span>
        <a href="https://www.gurukulschool.net/#privacy-policy">Privacy Policy</a>
      </div>
    </footer>
  );
}
