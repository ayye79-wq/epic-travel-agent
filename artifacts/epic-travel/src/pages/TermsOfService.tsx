import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <h1 className="font-serif text-4xl font-bold text-primary mb-2">Terms of Service</h1>
          <p className="text-muted-foreground text-sm mb-10">Last updated: June 2025</p>

          <div className="prose prose-slate max-w-none space-y-8 text-foreground/80 leading-relaxed">

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">1. Agreement to Terms</h2>
              <p>
                By accessing our website or using the services of Epic Travel Agent PLC ("Epic Travel", "we", "our", or "us"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please discontinue use of our website and services immediately.
              </p>
              <p className="mt-3">
                Epic Travel Agent PLC is a licensed travel agency registered and operating in Addis Ababa, Ethiopia, at TIGIS BLDG 301 Bole Road, Infront of Dembel City Center.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">2. Our Services</h2>
              <p>Epic Travel Agent PLC provides the following travel-related services:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Domestic and international airline ticketing</li>
                <li>Visa application assistance and documentation support</li>
                <li>Hotel and accommodation booking</li>
                <li>Curated travel packages and itineraries</li>
                <li>International and group tours</li>
              </ul>
              <p className="mt-3">
                We act as an intermediary between clients and third-party service providers (airlines, hotels, visa authorities). We are not liable for the actions, omissions, or failures of those third parties.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">3. Bookings and Reservations</h2>
              <p>
                All bookings are subject to availability and confirmation. A booking is only confirmed once you receive a written confirmation from us and full or agreed partial payment has been received.
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Prices quoted are subject to change until a booking is confirmed and paid.</li>
                <li>It is your responsibility to ensure all traveller details (names, passport numbers, dates of birth) are accurate at the time of booking.</li>
                <li>Epic Travel Agent PLC is not liable for costs arising from incorrect information provided by the client.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">4. Payments</h2>
              <p>
                Payment terms will be communicated at the time of booking. We accept payments in Ethiopian Birr (ETB) and other currencies as agreed. All transactions are subject to any applicable taxes and service charges.
              </p>
              <p className="mt-3">
                Failure to make payment by the agreed deadline may result in cancellation of the booking. Epic Travel Agent PLC reserves the right to apply cancellation fees in such cases.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">5. Cancellations and Refunds</h2>
              <p>
                Cancellation policies vary depending on the airline, hotel, or tour operator involved. We will communicate the applicable policy at the time of booking.
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Cancellation requests must be submitted in writing to <a href="mailto:info@epictagent.com" className="text-accent hover:underline">info@epictagent.com</a> or <a href="mailto:epictravelagentplc@gmail.com" className="text-accent hover:underline">epictravelagentplc@gmail.com</a>.</li>
                <li>Refunds, where applicable, will be processed within the timeframe specified by the relevant service provider.</li>
                <li>Service fees charged by Epic Travel Agent PLC are generally non-refundable unless otherwise stated.</li>
                <li>We are not responsible for refunds on non-refundable tickets or bookings as defined by the airline or service provider.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">6. Travel Documents and Visa Responsibility</h2>
              <p>
                It is the sole responsibility of each traveller to ensure they hold valid travel documents including a passport, visa, and any other required permits for their destination country.
              </p>
              <p className="mt-3">
                While we provide visa assistance services, Epic Travel Agent PLC does not guarantee visa approval. The decision to grant or deny a visa rests entirely with the relevant embassy or consulate. We are not liable for visa rejections, delays, or associated costs.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">7. Travel Insurance</h2>
              <p>
                We strongly recommend that all travellers obtain comprehensive travel insurance covering medical emergencies, trip cancellation, lost baggage, and personal liability. Epic Travel Agent PLC is not liable for any losses that adequate travel insurance would have covered.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">8. Limitation of Liability</h2>
              <p>
                Epic Travel Agent PLC acts as an agent for airlines, hotels, and other service providers. We are not responsible for:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Flight delays, cancellations, or schedule changes by airlines.</li>
                <li>Changes in hotel standards, overbooking, or property issues.</li>
                <li>Acts of God, natural disasters, political unrest, strikes, or other force majeure events.</li>
                <li>Personal injury, loss, or damage to property during travel.</li>
              </ul>
              <p className="mt-3">
                Our maximum liability to any client shall not exceed the total amount paid to Epic Travel Agent PLC for the services in question.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">9. Website Use</h2>
              <p>
                The content on this website is provided for general information purposes only. You may not reproduce, distribute, or use any content from this website without our prior written consent. We reserve the right to update or remove content at any time without notice.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">10. Governing Law</h2>
              <p>
                These Terms of Service are governed by the laws of the Federal Democratic Republic of Ethiopia. Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the courts of Addis Ababa, Ethiopia.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">11. Changes to These Terms</h2>
              <p>
                We reserve the right to update these Terms of Service at any time. Changes will be effective upon posting to this page. Continued use of our services after any changes constitutes your acceptance of the revised terms.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">12. Contact Us</h2>
              <p>For questions or concerns about these Terms of Service, please reach out to us:</p>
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
