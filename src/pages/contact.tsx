import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Us - TALENTA.KIDS"
        description="Get in touch with TALENTA.KIDS. Schedule a tour, ask questions, or learn more about our premium child development programs."
      />

      <Navigation />

      <div className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-pink-50 to-amber-50 dark:from-violet-950 dark:via-pink-950 dark:to-amber-950 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-violet-900 via-pink-900 to-amber-900 dark:from-violet-100 dark:via-pink-100 dark:to-amber-100 bg-clip-text text-transparent">
                Let's Start Your Child's Journey
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                Have questions? Ready to schedule a tour? We're here to help you discover if TALENTA.KIDS is the right fit for your family.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card className="p-8 lg:p-10">
                <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                        First Name *
                      </label>
                      <Input id="firstName" placeholder="John" required />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                        Last Name *
                      </label>
                      <Input id="lastName" placeholder="Smith" required />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <Input id="email" type="email" placeholder="john.smith@example.com" required />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
                  </div>

                  <div>
                    <label htmlFor="childAge" className="block text-sm font-medium mb-2">
                      Child's Age
                    </label>
                    <Input id="childAge" placeholder="e.g., 5 years old" />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your needs, questions, or what you're looking for..."
                      rows={6}
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-violet-600 hover:bg-violet-700">
                    Send Message
                  </Button>
                </form>
              </Card>

              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Visit Us</h2>
                  <div className="space-y-6">
                    <Card className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-violet-100 dark:bg-violet-900/30 rounded-xl flex items-center justify-center shrink-0">
                          <MapPin className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Address</h3>
                          <p className="text-gray-600 dark:text-gray-400">
                            123 Development Street<br />
                            Downtown District<br />
                            City, State 12345
                          </p>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center shrink-0">
                          <Phone className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Phone</h3>
                          <p className="text-gray-600 dark:text-gray-400">
                            +1 (555) 123-4567
                          </p>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center shrink-0">
                          <Mail className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Email</h3>
                          <p className="text-gray-600 dark:text-gray-400">
                            hello@talenta.kids
                          </p>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center shrink-0">
                          <Clock className="w-6 h-6 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Operating Hours</h3>
                          <p className="text-gray-600 dark:text-gray-400">
                            Monday - Friday: 7:30 AM - 6:00 PM<br />
                            Saturday - Sunday: Closed
                          </p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>

                <Card className="p-8 bg-gradient-to-br from-violet-100 via-pink-100 to-amber-100 dark:from-violet-950 dark:via-pink-950 dark:to-amber-950">
                  <h3 className="text-2xl font-bold mb-4">Ready to Visit?</h3>
                  <p className="mb-6 text-gray-700 dark:text-gray-300">
                    Experience TALENTA.KIDS firsthand. Schedule a private tour and see our programs in action.
                  </p>
                  <Button asChild size="lg" className="w-full bg-violet-600 hover:bg-violet-700">
                    <Link href="/tour">Schedule Your Private Tour</Link>
                  </Button>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-violet-50 dark:bg-violet-950/20">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-bold mb-2">What ages do you accept?</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We welcome children aged 3-12 years old, with age-adapted development tracks tailored to each developmental phase.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-bold mb-2">What are your hours of operation?</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We're open Monday through Friday, 7:30 AM to 6:00 PM, to accommodate working parents' schedules.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-bold mb-2">How is TALENTA.KIDS different from regular daycare?</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We're not a daycare—we're a premium child development center. Every hour is structured around NTC-inspired cognitive development, movement, creativity, and social growth. Zero empty screen time, 100% active engagement.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-bold mb-2">Do you offer tours?</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Yes! We encourage all prospective families to schedule a private tour. You'll see our facility, meet our team, and watch our programs in action.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-bold mb-2">What is the NTC approach?</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  The Nikola Tesla Center (NTC) approach is based on neuroscience research emphasizing discovery-based learning, associative intelligence, and multi-sensory engagement. Learn more on our <Link href="/approach" className="text-violet-600 dark:text-violet-400 hover:underline">Approach page</Link>.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-950 text-gray-400 py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center">
              <p className="text-sm">© {new Date().getFullYear()} TALENTA.KIDS. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}