import { Layout } from "@/components/layout/Layout";

const Privacy = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-hero-gradient py-16">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Privacy <span className="text-primary">Policy</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="section-padding bg-background">
        <div className="section-container max-w-4xl">
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-card space-y-8 text-muted-foreground leading-relaxed">
            
            {/* Intro */}
            <p>
              At Sakthi Dental Clinic, we are committed to protecting your privacy.
              This Privacy Policy outlines how we collect, use, store, and disclose
              information from visitors and users of our website.
            </p>

            {/* Section 1 */}
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                1. Information We Collect
              </h2>
              <p>
                We may collect personal identification information from users in several
                ways, including when users:
              </p>
              <ul className="list-disc list-inside mt-3 space-y-2">
                <li>Visit our website</li>
                <li>Fill out forms (e.g. contact or appointment requests)</li>
                <li>Engage with features, services, or resources on our site</li>
              </ul>

              <p className="mt-4">Types of information we may collect include:</p>
              <ul className="list-disc list-inside mt-2 space-y-2">
                <li>Name</li>
                <li>Email address</li>
                <li>Phone number</li>
              </ul>

              <p className="mt-4">
                Users can visit our site anonymously. We only collect personal data
                when it is voluntarily submitted by users. Refusing to provide certain
                personal information may limit access to some site features or services.
              </p>

              <p className="mt-4">
                We may also gather non-personal identification information, such as:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-2">
                <li>Browser type</li>
                <li>Device details</li>
                <li>Operating system</li>
                <li>Internet service provider</li>
                <li>Technical data related to user interaction with the site</li>
              </ul>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                2. Cookies
              </h2>
              <p>
                Our website may use “cookies” to enhance the user experience. Cookies
                are small files stored on a user’s device for record-keeping purposes
                and to track preferences or site activity.
              </p>
              <p className="mt-3">
                Users can set their browser to refuse cookies or alert them when cookies
                are being used. Please note that disabling cookies may affect some site
                functionality.
              </p>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                3. How We Use Your Information
              </h2>
              <p>Collected information may be used for the following purposes:</p>
              <ul className="list-disc list-inside mt-3 space-y-2">
                <li>To operate and manage the website</li>
                <li>To improve customer service</li>
                <li>To enhance the website experience</li>
                <li>To communicate via email regarding inquiries or appointments</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                4. Data Security
              </h2>
              <p>
                We implement appropriate security measures for data collection,
                storage, and processing to safeguard your personal information from
                unauthorized access, alteration, or destruction.
              </p>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                5. Information Sharing
              </h2>
              <p>
                We do not sell, trade, or rent personal identification information to
                third parties.
              </p>
              <p className="mt-3">
                We may share general demographic data (not linked to any personal
                information) with trusted partners or affiliates to improve service
                delivery and site performance.
              </p>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                6. Children’s Privacy
              </h2>
              <p>
                In compliance with the Children’s Online Privacy Protection Act (COPPA),
                we do not knowingly collect any personal information from children under
                the age of 13. Our site is not intended to attract users below this age
                group.
              </p>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                7. Changes to This Policy
              </h2>
              <p>
                Sakthi Dental Clinic may update this Privacy Policy from time to time.
                We encourage users to review this page periodically to stay informed
                about how we protect your information.
              </p>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                8. Acceptance of Terms
              </h2>
              <p>
                By using this website, you agree to this policy. If you do not accept
                our Privacy Policy, please do not use our website.
              </p>
              <p className="mt-3">
                Continued use of the site following any updates will be deemed as your
                acceptance of the revised policy.
              </p>
            </section>

            {/* Section 9 */}
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                9. Contact Us
              </h2>
              <p>If you have any questions about this Privacy Policy, please contact us:</p>
              <div className="mt-4">
                <p><strong>Sakthi Dental Clinic</strong></p>
                <p>B2/8, SBM Layout, Anthivadi, Hosur, Tamil Nadu 635109, India</p>
                <p>Email: info@sakthidentalclinic.in</p>
                <p>Phone: +91 9862890897 / +91 9363298118</p>
              </div>
            </section>

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
