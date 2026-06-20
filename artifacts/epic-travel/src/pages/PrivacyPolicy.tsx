import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <h1 className="font-serif text-4xl font-bold text-primary mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground text-sm mb-10">Last updated: June 2025</p>

          <div className="prose prose-slate max-w-none space-y-8 text-foreground/80 leading-relaxed">

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">1. Introduction</h2>
              <p>
                Epic Travel Agent PLC ("we", "our", or "us"), located at TIGIS BLDG 301 Bole Road, in front of Dembel City Center, Addis Ababa, Ethiopia, is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our travel services.
              </p>
              <p className="mt-3">
                By using our services, you agree to the collection and use of information in accordance with this policy. If you do not agree, please do not use our website or services.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">2. Information We Collect</h2>
              <p>We may collect the following types of information:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li><strong>Personal Identification Information:</strong> Full name, date of birth, nationality, passport details, and identity documents required for booking flights, visas, and hotels.</li>
                <li><strong>Contact Information:</strong> Email address, phone number, and physical address.</li>
                <li><strong>Travel Preferences:</strong> Destination preferences, dietary requirements, accommodation preferences, and special assistance needs.</li>
                <li><strong>Payment Information:</strong> Billing details necessary to process travel bookings. We do not store full card numbers.</li>
                <li><strong>Communication Records:</strong> Emails, messages, and enquiries you send to us.</li>
                <li><strong>Website Usage Data:</strong> IP address, browser type, pages visited, and time spent on our site (collected via cookies and analytics tools).</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">3. How We Use Your Information</h2>
              <p>We use your personal information to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Process and confirm flight bookings, hotel reservations, visa applications, and travel packages.</li>
                <li>Communicate booking confirmations, itineraries, and travel updates.</li>
                <li>Respond to your enquiries and provide customer support.</li>
                <li>Send you promotional offers and travel deals (only if you have subscribed or consented).</li>
                <li>Comply with legal obligations, including those required by Ethiopian aviation, immigration, and tax authorities.</li>
                <li>Improve our website and service quality.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">4. Sharing Your Information</h2>
              <p>We do not sell or rent your personal data. We may share your information with:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li><strong>Airlines and Transport Providers:</strong> To issue tickets and confirm reservations.</li>
                <li><strong>Hotels and Accommodation Partners:</strong> To confirm your bookings.</li>
                <li><strong>Visa Processing Authorities:</strong> Embassies and consulates as required for visa applications.</li>
                <li><strong>Payment Processors:</strong> Secure third-party processors to handle transactions.</li>
                <li><strong>Legal Authorities:</strong> Where required by law or government regulation in Ethiopia or the destination country.</li>
              </ul>
              <p className="mt-3">All third parties are required to handle your data securely and only for the stated purpose.</p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">5. Data Retention</h2>
              <p>
                We retain your personal data for as long as necessary to fulfil the purposes described in this policy, or as required by law. Booking records may be retained for up to 7 years for accounting and legal compliance purposes.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">6. Cookies</h2>
              <p>
                Our website may use cookies to enhance your browsing experience. Cookies are small data files stored on your device. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, some features of our website may not function properly without cookies.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">7. Your Rights</h2>
              <p>You have the right to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Access the personal information we hold about you.</li>
                <li>Request correction of inaccurate or incomplete data.</li>
                <li>Request deletion of your personal data, subject to legal obligations.</li>
                <li>Withdraw consent to marketing communications at any time.</li>
                <li>Lodge a complaint with relevant data protection authorities.</li>
              </ul>
              <p className="mt-3">To exercise any of these rights, please contact us at <a href="mailto:info@epictagent.com" className="text-accent hover:underline">info@epictagent.com</a> or <a href="mailto:epictravelagentplc@gmail.com" className="text-accent hover:underline">epictravelagentplc@gmail.com</a>.</p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">8. Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">9. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to read their privacy policies before providing any personal information.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">10. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">11. Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us:</p>
              <address className="not-italic mt-3 space-y-1">
                <p className="font-semibold text-foreground">Epic Travel Agent PLC</p>
                <p>TIGIS BLDG 301 Bole Road, Infront of Dembel City Center</p>
                <p>Addis Ababa, Ethiopia</p>
                <p>Phone: +251 926 829 999</p>
                <p>Email: <a href="mailto:info@epictagent.com" className="text-accent hover:underline">info@epictagent.com</a> / <a href="mailto:epictravelagentplc@gmail.com" className="text-accent hover:underline">epictravelagentplc@gmail.com</a></p>
              </address>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
