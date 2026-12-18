// src/pages/LegalPages.jsx
// Terms (/terms), Privacy (/privacy) and Refund policy (/refunds).
// Business details come from src/data/legal.js.
import React from "react";
import { Link } from "react-router-dom";
import { LEGAL } from "../data/legal";

function Mail() {
  return <a href={`mailto:${LEGAL.email}`} style={styles.link}>{LEGAL.email}</a>;
}

function TraderDetails() {
  return (
    <p style={styles.text}>
      {LEGAL.tradingName}{" "}
      {LEGAL.ownerName
        ? <>is the trading name of {LEGAL.ownerName}, a sole trader in the {LEGAL.country}.</>
        : <>is run by a sole trader in the {LEGAL.country}.</>}
      {LEGAL.address && <> Postal address: {LEGAL.address}.</>} Email: <Mail />.
    </p>
  );
}

function LegalPage({ title, intro, children }) {
  return (
    <div style={styles.page}>
      <div style={styles.inner}>
        <h1 style={styles.title}>{title}</h1>
        <p style={styles.updated}>Last updated: {LEGAL.lastUpdated}</p>
        {intro && <p style={styles.intro}>{intro}</p>}
        {children}
        <p style={styles.footerLinks}>
          <Link to="/terms" style={styles.link}>Terms</Link> ·{" "}
          <Link to="/privacy" style={styles.link}>Privacy</Link> ·{" "}
          <Link to="/refunds" style={styles.link}>Refund policy</Link>
        </p>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section style={styles.section}>
      <h2 style={styles.sectionTitle}>{title}</h2>
      {children}
    </section>
  );
}

// ---------------------------------------------------------------- Terms

export function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={`These terms apply when you use ${LEGAL.website}, create an account or buy Premium. Please read them, especially the parts about your right to cancel and refunds.`}
    >
      <Section title="1. Who we are">
        <TraderDetails />
        <p style={styles.text}>“We”, “us” and “our” mean {LEGAL.tradingName}. “You” means the person using the site.</p>
      </Section>

      <Section title="2. The service">
        <p style={styles.text}>
          {LEGAL.tradingName} is an online dictionary and set of learning tools for Arabic. Some
          words and features are free. Premium unlocks every word and the study tools that use them.
          You need an account to buy Premium.
        </p>
      </Section>

      <Section title="3. Your account">
        <ul style={styles.list}>
          <li>Give a real email address and keep your password private.</li>
          <li>An account is for one person. Please don’t share it or Premium access.</li>
          <li>If you are under 13, ask a parent or guardian to create the account for you.</li>
        </ul>
      </Section>

      <Section title="4. Premium and payment">
        <ul style={styles.list}>
          <li>Premium costs the price shown on the <Link to="/billing" style={styles.link}>Premium page</Link> when you buy (currently £75 a year).</li>
          <li>We are not registered for VAT, so no VAT is added. The price you see is the price you pay.</li>
          <li>Payments are taken by Stripe. We never see or store your full card number.</li>
          <li>There are two options:
            <ul style={styles.list}>
              <li><strong>Renews every year:</strong> you are charged now and then once a year on the same date until you cancel.</li>
              <li><strong>One year only:</strong> you are charged once and your access ends after a year. It does not renew.</li>
            </ul>
          </li>
          <li>Premium starts as soon as your payment goes through.</li>
          <li>If we change the price, we will tell you by email at least 30 days before your next renewal. You can cancel before it renews.</li>
        </ul>
      </Section>

      <Section title="5. Cancelling renewal">
        <p style={styles.text}>
          You can stop a yearly subscription renewing at any time under <strong>Manage
          Subscription</strong> on the <Link to="/billing" style={styles.link}>Premium page</Link>,
          or by emailing <Mail />. You keep Premium until the end of the year you have paid for,
          and you will not be charged again.
        </p>
      </Section>

      <Section title="6. Your right to cancel and refunds">
        <p style={styles.text}>
          Under the Consumer Contracts Regulations 2013 you would normally have 14 days to cancel an
          online purchase. Premium is digital content that starts straight away. Before you pay, we
          ask you to agree that access starts immediately and that you lose this 14-day right once it
          starts. If you agree and pay, <strong>the fee is non-refundable</strong>. See our{" "}
          <Link to="/refunds" style={styles.link}>Refund policy</Link>.
        </p>
        <p style={styles.text}>
          This does not affect your legal rights. Under the Consumer Rights Act 2015, Premium must be
          as described, fit for purpose and of satisfactory quality. If it isn’t, contact us and we
          will put it right, or give you a partial or full refund where the law says so.
        </p>
      </Section>

      <Section title="7. Using the content">
        <ul style={styles.list}>
          <li>The site is for your own personal learning.</li>
          <li>Don’t copy, scrape, resell or republish the dictionary content, or use automated tools to download it.</li>
          <li>Don’t try to get around the Premium lock or interfere with the site.</li>
          <li>Qur’an examples come from the Quranic Arabic Corpus. See <Link to="/sources" style={styles.link}>Sources &amp; Credits</Link>.</li>
        </ul>
        <p style={styles.text}>
          We work hard to keep entries accurate, but mistakes can happen. Please don’t rely on the
          site for exams, translation work or religious rulings without checking. If you find an
          error, email <Mail />.
        </p>
      </Section>

      <Section title="8. Changes and availability">
        <p style={styles.text}>
          We keep improving the site and may add, change or remove words and features. We aim to keep
          it available but can’t promise it will never be interrupted. If we ever stop offering
          Premium, we will refund the unused part of any year you have paid for.
        </p>
      </Section>

      <Section title="9. Ending your account">
        <p style={styles.text}>
          You can ask us to close your account at any time by emailing <Mail />. We may suspend or
          close an account that breaks these terms, for example by sharing access or copying
          content. If we close your account when you haven’t broken these terms, we will refund the
          unused part of any year you have paid for.
        </p>
      </Section>

      <Section title="10. Our responsibility to you">
        <p style={styles.text}>
          Nothing in these terms limits our liability for death or personal injury caused by our
          negligence, for fraud, or for anything else the law does not allow us to limit. Otherwise,
          we are not responsible for losses that were not foreseeable, or for business losses, as the
          site is for personal use. Our total liability to you is limited to the amount you paid us
          in the 12 months before the problem.
        </p>
      </Section>

      <Section title="11. Changes to these terms">
        <p style={styles.text}>
          We may update these terms. The date at the top shows the latest version. If a change affects
          your paid subscription, we will tell you by email before it applies.
        </p>
      </Section>

      <Section title="12. Law and disputes">
        <p style={styles.text}>
          These terms are governed by the law of the part of the United Kingdom where you live, and
          you can bring a claim in your local courts. If you have a problem, please email <Mail />{" "}
          first. We will try to sort it out quickly.
        </p>
      </Section>
    </LegalPage>
  );
}

// ---------------------------------------------------------------- Privacy

export function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This explains what personal information we collect, why, who we share it with and your rights. We keep it to the minimum the site needs."
    >
      <Section title="Who is responsible for your data">
        <TraderDetails />
        <p style={styles.text}>
          We are the “controller” of your personal data under UK data protection law (the UK GDPR and
          the Data Protection Act 2018). Questions about your data: <Mail />.
        </p>
      </Section>

      <Section title="What we collect and why">
        <h3 style={styles.subTitle}>Your account</h3>
        <p style={styles.text}>
          Your email address and password, so you can sign in. Passwords are stored encrypted by our
          sign-in provider, and we can’t see them. <em>Why:</em> to provide the service you signed up
          for (contract).
        </p>

        <h3 style={styles.subTitle}>Premium and payments</h3>
        <p style={styles.text}>
          Whether you have Premium, your subscription status and renewal date, and the customer and
          subscription IDs Stripe gives us. Card payments are handled by Stripe. We never receive your
          full card number. Stripe shows us your name, email, billing country and the last four digits
          and type of your card, and records that you agreed to the Terms and gave up the 14-day
          cancellation right. <em>Why:</em> to sell and provide Premium (contract), and to keep tax
          records (legal obligation).
        </p>

        <h3 style={styles.subTitle}>Error reports and emails</h3>
        <p style={styles.text}>
          If you report a mistake on a word page, we store what you write and it is emailed to us. If
          you email us, we keep the email and your address. <em>Why:</em> to fix the dictionary and
          reply to you (legitimate interests).
        </p>

        <h3 style={styles.subTitle}>Website statistics</h3>
        <p style={styles.text}>
          We use Google Analytics to see which pages are visited and how people find the site. It
          records things like the pages you view, your device and browser, and your approximate
          location, and it uses cookies. Google provides it. <em>Why:</em> to understand and improve
          the site.
        </p>

        <h3 style={styles.subTitle}>Kept only on your device</h3>
        <p style={styles.text}>
          Your saved words, study progress, points, streaks, search history and settings are stored in
          your browser (local storage). They are not sent to us. Clearing your browser’s site data
          deletes them. Your sign-in session is also kept in your browser so you stay signed in.
        </p>
      </Section>

      <Section title="Who we share it with">
        <p style={styles.text}>We only share data with services that run the site for us:</p>
        <ul style={styles.list}>
          <li><strong>Supabase</strong>: accounts, sign-in and our database (servers in the EU, in Ireland).</li>
          <li><strong>Stripe</strong>: payments and subscriptions.</li>
          <li><strong>Google</strong>: website statistics (Google Analytics).</li>
          <li><strong>Resend</strong>: emails error reports to us.</li>
          <li>Our website hosting provider, which serves the pages to your browser.</li>
        </ul>
        <p style={styles.text}>
          Some of these companies may handle data outside the UK, for example in the USA. When they do,
          it is protected by UK-approved safeguards such as the UK–US data bridge or standard
          contractual clauses. We never sell your data or use it for advertising.
        </p>
      </Section>

      <Section title="How long we keep it">
        <ul style={styles.list}>
          <li>Account and Premium details: while you have an account. Ask us and we will delete it.</li>
          <li>Payment records: as long as UK tax law requires (normally 6 years), even after an account is closed.</li>
          <li>Error reports and emails: until they are dealt with, and no longer than 2 years.</li>
        </ul>
      </Section>

      <Section title="Your rights">
        <p style={styles.text}>
          You can ask us for a copy of your data, to correct it, to delete it, to limit or object to how
          we use it, or to move it to another service. Email <Mail />. We will reply within one month.
        </p>
        <p style={styles.text}>
          If you are unhappy with how we handle your data, you can complain to the Information
          Commissioner’s Office (ICO) at{" "}
          <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer" style={styles.link}>ico.org.uk/make-a-complaint</a>.
          We would appreciate the chance to sort it out first.
        </p>
      </Section>

      <Section title="Changes">
        <p style={styles.text}>
          If we change how we use your data, we will update this page and the date at the top. For
          important changes we will email account holders.
        </p>
      </Section>
    </LegalPage>
  );
}

// ---------------------------------------------------------------- Refunds

export function RefundPage() {
  return (
    <LegalPage title="Refund Policy" intro="In short: Premium starts straight away, so the fee is non-refundable. You can stop it renewing at any time.">
      <Section title="Premium is non-refundable">
        <p style={styles.text}>
          Premium is digital content that starts as soon as you pay. Before paying, you tick a box to
          agree that access starts immediately and that you lose your 14-day right to cancel under the
          Consumer Contracts Regulations 2013. Because of this, we don’t give refunds once Premium has
          started, including for the part of a year you don’t use.
        </p>
      </Section>

      <Section title="Stopping renewal">
        <p style={styles.text}>
          If you chose the yearly subscription, you can turn off renewal at any time under{" "}
          <strong>Manage Subscription</strong> on the <Link to="/billing" style={styles.link}>Premium page</Link>.
          You keep Premium until the end of the year you paid for and won’t be charged again. If you
          chose “one year only”, there is nothing to cancel: it ends by itself.
        </p>
      </Section>

      <Section title="When we will refund">
        <ul style={styles.list}>
          <li><strong>Charged by mistake:</strong> for example, charged twice, or charged after you had turned renewal off.</li>
          <li><strong>Premium doesn’t work:</strong> if Premium isn’t as described and we can’t fix it, you are entitled to a partial or full refund under the Consumer Rights Act 2015.</li>
          <li><strong>We stop Premium:</strong> if we stop offering Premium, or close your account when you haven’t broken our <Link to="/terms" style={styles.link}>Terms</Link>, we refund the unused part of your year.</li>
        </ul>
        <p style={styles.text}>
          To ask, email <Mail /> with the email address of your account. Refunds go back to the card you
          paid with, usually within 5–10 working days. When a payment is refunded, Premium for that
          payment ends.
        </p>
      </Section>

      <Section title="Your legal rights">
        <p style={styles.text}>This policy does not affect your legal rights as a consumer.</p>
      </Section>
    </LegalPage>
  );
}

const styles = {
  page: {
    background: "#0A1A3A",
    minHeight: "100vh",
    padding: "40px 16px",
    color: "white",
    display: "flex",
    justifyContent: "center",
  },
  inner: { maxWidth: 860, width: "100%" },
  title: { textAlign: "center", fontSize: 40, marginBottom: 6, color: "#f59e0b" },
  updated: { textAlign: "center", opacity: 0.7, fontSize: 15, marginBottom: 24 },
  intro: { textAlign: "center", opacity: 0.9, fontSize: 19, lineHeight: 1.6, marginBottom: 30 },
  section: { background: "rgba(255,255,255,0.05)", padding: "20px 24px", borderRadius: 16, marginBottom: 20 },
  sectionTitle: { color: "#f59e0b", margin: "0 0 10px", fontSize: 24 },
  subTitle: { fontSize: 19, margin: "16px 0 4px", color: "#fde68a" },
  text: { lineHeight: 1.7, fontSize: 17, margin: "0 0 10px" },
  list: { lineHeight: 1.7, fontSize: 17, paddingLeft: 22, margin: "0 0 10px" },
  link: { color: "#8cb9e5" },
  footerLinks: { textAlign: "center", marginTop: 30, fontSize: 16 },
};
