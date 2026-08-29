import Link from "next/link";
import styles from "./page.module.css";

interface Service {
  name: string;
  description: string;
  href: string;
  tag: string;
}

const services: Service[] = [
  {
    name: "Submit a support ticket",
    description:
      "Report an IT issue or request access. Track the status of your requests.",
    href: "/tickets",
    tag: "Support",
  },
  {
    name: "Account & password",
    description:
      "Manage your KTH account, reset your password and configure two-factor authentication.",
    href: "/tickets",
    tag: "Account",
  },
  {
    name: "Software & licenses",
    description:
      "Request licensed software for teaching, research and coursework.",
    href: "/tickets",
    tag: "Software",
  },
  {
    name: "Network & VPN",
    description: "Connect to eduroam and the KTH VPN from on and off campus.",
    href: "/tickets",
    tag: "Network",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1>KTH IT Portal</h1>
        <p>
          Your single place to find IT services and get help. Browse the
          services below or submit a support ticket and we&apos;ll get back to
          you.
        </p>
        <Link href="/tickets" className={styles.cta}>
          Submit a support ticket
        </Link>
      </section>

      <section>
        <h2 className={styles.sectionTitle}>Services</h2>
        <div className={styles.grid}>
          {services.map((service) => (
            <Link
              key={service.name}
              href={service.href}
              className={styles.card}
            >
              <span className={styles.cardTag}>{service.tag}</span>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
