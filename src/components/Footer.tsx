import styles from "@/components/Footer.module.css";

export function Footer() {
  return (
    <footer id="contact" className={styles.footer} aria-label="Site footer">
      <div className={styles.wrap}>
        <div className={styles.top}>
          <section>
            <h2 className={styles.newsletterTitle}>Be the first to know</h2>
            <p className={styles.muted}>Sign up for updates from metta muse.</p>
            <form className={styles.subscribe}>
              <label htmlFor="email" className="visuallyHidden">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className={styles.input}
                placeholder="Enter your e-mail..."
              />
              <button type="submit" className={styles.button}>
                Subscribe
              </button>
            </form>
          </section>

          <section>
            <h2 className={styles.blockTitle}>Contact us</h2>
            <ul className={styles.contactList}>
              <li>+44 221 133 5360</li>
              <li>customercare@mettamuse.com</li>
              <li>USD</li>
            </ul>
            <p className={styles.muted}>
              Transactions will be completed in Euros and a currency reference is visible on hover.
            </p>
          </section>
        </div>

        <div className={styles.bottom}>
          <div className={styles.columns}>
            <section>
              <h2 className={styles.blockTitle}>metta muse</h2>
              <ul className={styles.list}>
                <li>About Us</li>
                <li>Stories</li>
                <li>Artisans</li>
                <li>Boutiques</li>
                <li>Contact Us</li>
                <li>EU Compliances Docs</li>
              </ul>
            </section>

            <section>
              <h2 className={styles.blockTitle}>Quick links</h2>
              <ul className={styles.list}>
                <li>Orders &amp; Shipping</li>
                <li>Join/Login as a Seller</li>
                <li>Payment &amp; Pricing</li>
                <li>Return &amp; Refunds</li>
                <li>FAQs</li>
                <li>Privacy Policy</li>
                <li>Terms &amp; Conditions</li>
              </ul>
            </section>

            <section>
              <h2 className={styles.blockTitle}>metta muse accepts</h2>
              <div className={styles.payments} aria-label="Accepted payment methods">
                <span className={styles.pill}>GPay</span>
                <span className={styles.pill}>Mastercard</span>
                <span className={styles.pill}>PayPal</span>
                <span className={styles.pill}>Amex</span>
                <span className={styles.pill}>Apple Pay</span>
              </div>
            </section>
          </div>
          <p className={styles.copy}>Copyright 2023 mettamuse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
