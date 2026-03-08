import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Us - TALENTA.KIDS"
        description="Get in touch with TALENTA.KIDS. Schedule a tour, ask questions, or learn more about our premium child development programs."
      />

      <Navigation />

      <div className="min-h-screen bg-white dark:bg-gray-950">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-gradient-to-br from-white via-brand-purple/5 to-brand-green/5 dark:from-gray-950 dark:via-brand-purple/10 dark:to-brand-green/10">
          <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-brand-yellow/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-10 w-[600px] h-[600px] bg-brand-purple/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
            <div className="max-w-3xl">
              <Badge className="bg-brand-green text-white px-6 py-2 text-base font-bold mb-6 shadow-lg shadow-brand-green/30">
                Get in Touch
              </Badge>
              
              <h1 className="font-display text-6xl lg:text-7xl font-black mb-8 leading-[1.05]">
                Let's Start Your Child's{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-brand-green via-brand-purple to-brand-yellow bg-clip-text text-transparent">
                    Journey
                  </span>
                  <span className="absolute -bottom-3 left-0 w-full h-4 bg-brand-yellow/40 rounded-full blur-md" />
                </span>
              </h1>
              
              <p className="text-2xl text-gray-700 dark:text-gray-300 leading-relaxed">
                Have questions? Ready to schedule a tour? We're here to help you discover 
                if TALENTA.KIDS is the right fit for your family.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-24 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-5 gap-12">
              {/* Contact Form */}
              <div className="lg:col-span-3">
                <Card className="p-10 lg:p-12 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 shadow-xl">
                  <h2 className="font-display text-4xl font-black mb-8">Send Us a Message</h2>
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
                          First Name *
                        </label>
                        <Input 
                          id="firstName" 
                          placeholder="John" 
                          required 
                          className="h-14 text-base border-2 focus:border-brand-green transition-colors"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
                          Last Name *
                        </label>
                        <Input 
                          id="lastName" 
                          placeholder="Smith" 
                          required 
                          className="h-14 text-base border-2 focus:border-brand-green transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
                        Email Address *
                      </label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="john.smith@example.com" 
                        required 
                        className="h-14 text-base border-2 focus:border-brand-green transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
                        Phone Number
                      </label>
                      <Input 
                        id="phone" 
                        type="tel" 
                        placeholder="+1 (555) 123-4567" 
                        className="h-14 text-base border-2 focus:border-brand-green transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="childAge" className="block text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
                        Child's Age
                      </label>
                      <Input 
                        id="childAge" 
                        placeholder="e.g., 5 years old" 
                        className="h-14 text-base border-2 focus:border-brand-green transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your needs, questions, or what you're looking for..."
                        rows={6}
                        required
                        className="text-base border-2 focus:border-brand-green transition-colors resize-none"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full h-16 bg-brand-green hover:bg-brand-green/90 text-white font-bold text-lg rounded-2xl shadow-lg shadow-brand-green/30 transition-all hover:shadow-xl hover:shadow-brand-green/40"
                    >
                      Send Message <Send className="ml-2 w-5 h-5" />
                    </Button>
                  </form>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="p-8 bg-gradient-to-br from-brand-green/10 to-white dark:from-brand-green/20 dark:to-gray-900 border-2 border-brand-green/30 hover:border-brand-green transition-all duration-300 hover:shadow-xl">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-brand-green rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-brand-green/30">
                      <MapPin className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">Address</h3>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        123 Development Street<br />
                        Downtown District<br />
                        City, State 12345
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-8 bg-gradient-to-br from-brand-purple/10 to-white dark:from-brand-purple/20 dark:to-gray-900 border-2 border-brand-purple/30 hover:border-brand-purple transition-all duration-300 hover:shadow-xl">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-brand-purple rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-brand-purple/30">
                      <Phone className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">Phone</h3>
                      <p className="text-gray-700 dark:text-gray-300 text-lg font-semibold">
                        +1 (555) 123-4567
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-8 bg-gradient-to-br from-brand-yellow/10 to-white dark:from-brand-yellow/20 dark:to-gray-900 border-2 border-brand-yellow/30 hover:border-brand-yellow transition-all duration-300 hover:shadow-xl">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-brand-yellow rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-brand-yellow/30">
                      <Mail className="w-7 h-7 text-gray-900" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">Email</h3>
                      <p className="text-gray-700 dark:text-gray-300 text-lg font-semibold">
                        hello@talenta.kids
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-8 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 border-2 border-gray-200 dark:border-gray-700">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gray-900 dark:bg-white rounded-2xl flex items-center justify-center shrink-0">
                      <Clock className="w-7 h-7 text-white dark:text-gray-900" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">Operating Hours</h3>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        Monday - Friday: 7:30 AM - 6:00 PM<br />
                        Saturday - Sunday: Closed
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-8 bg-gradient-to-r from-brand-green via-brand-purple to-brand-yellow relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
                  <div className="relative">
                    <h3 className="font-display text-2xl font-black mb-3 text-white">Ready to Visit?</h3>
                    <p className="mb-6 text-white/95 leading-relaxed">
                      Experience TALENTA.KIDS firsthand. Schedule a private tour and see our programs in action.
                    </p>
                    <Button asChild size="lg" className="w-full h-14 bg-white text-brand-green hover:bg-gray-100 font-bold text-lg rounded-2xl shadow-xl">
                      <Link href="/tour">Schedule Your Private Tour</Link>
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-gradient-to-br from-brand-purple/5 via-white to-brand-green/5 dark:from-brand-purple/10 dark:via-gray-950 dark:to-brand-green/10">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <Badge className="bg-brand-yellow text-gray-900 px-6 py-2 text-base font-bold mb-6">
                FAQ
              </Badge>
              <h2 className="font-display text-5xl font-black mb-6">Frequently Asked Questions</h2>
            </div>
            
            <div className="space-y-6">
              <Card className="p-8 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 hover:border-brand-green transition-all duration-300 hover:shadow-xl">
                <h3 className="font-display text-xl font-bold mb-3 text-gray-900 dark:text-gray-100">What ages do you accept?</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  We welcome children aged 3-12 years old, with age-adapted development tracks tailored to each developmental phase.
                </p>
              </Card>

              <Card className="p-8 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 hover:border-brand-purple transition-all duration-300 hover:shadow-xl">
                <h3 className="font-display text-xl font-bold mb-3 text-gray-900 dark:text-gray-100">What are your hours of operation?</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  We're open Monday through Friday, 7:30 AM to 6:00 PM, to accommodate working parents' schedules.
                </p>
              </Card>

              <Card className="p-8 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 hover:border-brand-yellow transition-all duration-300 hover:shadow-xl">
                <h3 className="font-display text-xl font-bold mb-3 text-gray-900 dark:text-gray-100">How is TALENTA.KIDS different from regular daycare?</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  We're not a daycare—we're a premium child development center. Every hour is structured around NTC-inspired cognitive development, movement, creativity, and social growth. Zero empty screen time, 100% active engagement.
                </p>
              </Card>

              <Card className="p-8 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 hover:border-brand-green transition-all duration-300 hover:shadow-xl">
                <h3 className="font-display text-xl font-bold mb-3 text-gray-900 dark:text-gray-100">Do you offer tours?</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Yes! We encourage all prospective families to schedule a private tour. You'll see our facility, meet our team, and watch our programs in action.
                </p>
              </Card>

              <Card className="p-8 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 hover:border-brand-purple transition-all duration-300 hover:shadow-xl">
                <h3 className="font-display text-xl font-bold mb-3 text-gray-900 dark:text-gray-100">What is the NTC approach?</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  The Nikola Tesla Center (NTC) approach is based on neuroscience research emphasizing discovery-based learning, associative intelligence, and multi-sensory engagement. Learn more on our{" "}
                  <Link href="/approach" className="text-brand-purple hover:text-brand-purple/80 font-semibold underline decoration-2 underline-offset-2">
                    Approach page
                  </Link>.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-950 text-gray-400 py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
              <div>
                <h3 className="font-display text-2xl font-black text-white mb-4">TALENTA.KIDS</h3>
                <p className="text-sm leading-relaxed">
                  Premium child development center for ages 3-12. Where intelligent play meets infinite potential.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-4">Programs</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/programs" className="hover:text-brand-green transition-colors">All Programs</Link></li>
                  <li><Link href="/approach" className="hover:text-brand-green transition-colors">NTC Approach</Link></li>
                  <li><Link href="/about" className="hover:text-brand-green transition-colors">About Us</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-4">Get Started</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/tour" className="hover:text-brand-green transition-colors">Schedule Tour</Link></li>
                  <li><Link href="/contact" className="hover:text-brand-green transition-colors">Contact Us</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-4">Contact</h4>
                <ul className="space-y-2 text-sm">
                  <li>123 Development Street</li>
                  <li>City, State 12345</li>
                  <li>+1 (555) 123-4567</li>
                  <li>hello@talenta.kids</li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-800 pt-8 text-center text-sm">
              <p>© {new Date().getFullYear()} TALENTA.KIDS. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}