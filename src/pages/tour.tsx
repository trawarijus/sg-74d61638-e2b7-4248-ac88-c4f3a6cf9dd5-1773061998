import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Clock, Users, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Tour() {
  return (
    <>
      <SEO
        title="Schedule a Tour - TALENTA.KIDS"
        description="Book your private tour of TALENTA.KIDS. Experience our NTC-inspired programs, meet our team, and see why parents choose us for their children's development."
      />

      <Navigation />

      <div className="min-h-screen bg-white dark:bg-gray-950">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-gradient-to-br from-white via-brand-green/5 to-brand-yellow/5 dark:from-gray-950 dark:via-brand-green/10 dark:to-brand-yellow/10">
          <div className="absolute top-10 right-10 w-[600px] h-[600px] bg-brand-purple/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-brand-green/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
            <div className="max-w-3xl">
              <Badge className="bg-brand-purple text-white px-6 py-2 text-base font-bold mb-6 shadow-lg shadow-brand-purple/30">
                Private Tour
              </Badge>
              
              <h1 className="font-display text-6xl lg:text-7xl font-black mb-8 leading-[1.05]">
                See the{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-brand-green via-brand-purple to-brand-yellow bg-clip-text text-transparent">
                    Difference
                  </span>
                  <span className="absolute -bottom-3 left-0 w-full h-4 bg-brand-yellow/40 rounded-full blur-md" />
                </span>
                {" "}Firsthand
              </h1>
              
              <p className="text-2xl text-gray-700 dark:text-gray-300 leading-relaxed">
                Experience a day at TALENTA.KIDS. Watch our NTC-inspired programs in action, 
                meet our expert team, and discover why parents trust us with their children's development.
              </p>
            </div>
          </div>
        </section>

        {/* What to Expect */}
        <section className="py-24 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <Badge className="bg-brand-green text-white px-6 py-2 text-base font-bold mb-6">
                Tour Experience
              </Badge>
              <h2 className="font-display text-5xl font-black mb-6">
                What to Expect During Your Visit
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                Your 45-minute private tour is designed to give you a complete picture 
                of the TALENTA.KIDS experience.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Users,
                  color: "green",
                  title: "Meet Our Team",
                  description: "Spend time with our expert educators and learn about their backgrounds in child development and the NTC approach."
                },
                {
                  icon: Sparkles,
                  color: "purple",
                  title: "See Programs Live",
                  description: "Watch children engaged in cognitive development, creative workshops, and kinetic growth sessions in real-time."
                },
                {
                  icon: CheckCircle2,
                  color: "yellow",
                  title: "Get Your Questions Answered",
                  description: "Ask anything about our curriculum, daily schedule, enrollment process, or developmental approach."
                }
              ].map((item, i) => (
                <Card key={i} className="p-10 text-center bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 hover:border-brand-green hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className={`w-20 h-20 rounded-2xl bg-brand-${item.color}/10 flex items-center justify-center mx-auto mb-6`}>
                    <item.icon className={`w-10 h-10 text-brand-${item.color}`} />
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
                    {item.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Form */}
        <section className="py-24 bg-gradient-to-br from-brand-green/5 via-white to-brand-purple/5 dark:from-brand-green/10 dark:via-gray-950 dark:to-brand-purple/10">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <Badge className="bg-brand-yellow text-gray-900 px-6 py-2 text-base font-bold mb-6">
                Book Your Tour
              </Badge>
              <h2 className="font-display text-5xl font-black mb-6">
                Schedule Your Private Visit
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                Choose a time that works for you. We'll confirm your appointment within 24 hours.
              </p>
            </div>

            <Card className="p-10 lg:p-12 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 shadow-2xl">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="parentName" className="block text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
                      Parent/Guardian Name *
                    </label>
                    <Input 
                      id="parentName" 
                      placeholder="Your full name" 
                      required 
                      className="h-14 text-base border-2 focus:border-brand-green transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
                      Email Address *
                    </label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="your.email@example.com" 
                      required 
                      className="h-14 text-base border-2 focus:border-brand-green transition-colors"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
                      Phone Number *
                    </label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      placeholder="+1 (555) 123-4567" 
                      required 
                      className="h-14 text-base border-2 focus:border-brand-green transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="childAge" className="block text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
                      Child's Age *
                    </label>
                    <Input 
                      id="childAge" 
                      placeholder="e.g., 5 years old" 
                      required 
                      className="h-14 text-base border-2 focus:border-brand-green transition-colors"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="preferredDate" className="block text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
                      Preferred Date *
                    </label>
                    <Input 
                      id="preferredDate" 
                      type="date" 
                      required 
                      className="h-14 text-base border-2 focus:border-brand-green transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="preferredTime" className="block text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
                      Preferred Time *
                    </label>
                    <Input 
                      id="preferredTime" 
                      type="time" 
                      required 
                      className="h-14 text-base border-2 focus:border-brand-green transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="additionalInfo" className="block text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
                    Additional Information
                  </label>
                  <Textarea
                    id="additionalInfo"
                    placeholder="Any specific questions or requirements for your tour? (Optional)"
                    rows={4}
                    className="text-base border-2 focus:border-brand-green transition-colors resize-none"
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full h-16 bg-gradient-to-r from-brand-green via-brand-purple to-brand-yellow text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all"
                >
                  Confirm Tour Booking <ArrowRight className="ml-2" />
                </Button>

                <p className="text-sm text-center text-gray-600 dark:text-gray-400">
                  We'll contact you within 24 hours to confirm your appointment.
                </p>
              </form>
            </Card>
          </div>
        </section>

        {/* Tour Details */}
        <section className="py-24 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-display text-5xl font-black mb-8 leading-tight">
                  Tour Details & Information
                </h2>
                <div className="space-y-6">
                  <Card className="p-6 bg-gradient-to-br from-brand-green/10 to-white dark:from-brand-green/20 dark:to-gray-900 border-2 border-brand-green/30">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-brand-green rounded-xl flex items-center justify-center shrink-0">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold mb-1 text-gray-900 dark:text-gray-100">Duration</h3>
                        <p className="text-gray-700 dark:text-gray-300">Approximately 45 minutes</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 bg-gradient-to-br from-brand-purple/10 to-white dark:from-brand-purple/20 dark:to-gray-900 border-2 border-brand-purple/30">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-brand-purple rounded-xl flex items-center justify-center shrink-0">
                        <Calendar className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold mb-1 text-gray-900 dark:text-gray-100">Available Times</h3>
                        <p className="text-gray-700 dark:text-gray-300">Monday-Friday, 9:00 AM - 4:00 PM</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 bg-gradient-to-br from-brand-yellow/10 to-white dark:from-brand-yellow/20 dark:to-gray-900 border-2 border-brand-yellow/30">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-brand-yellow rounded-xl flex items-center justify-center shrink-0">
                        <Users className="w-6 h-6 text-gray-900" />
                      </div>
                      <div>
                        <h3 className="font-bold mb-1 text-gray-900 dark:text-gray-100">Who Can Join</h3>
                        <p className="text-gray-700 dark:text-gray-300">Both parents welcome, children optional</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              <div className="space-y-8">
                <Card className="p-10 bg-gradient-to-r from-brand-green via-brand-purple to-brand-yellow relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
                  <div className="relative">
                    <h3 className="font-display text-3xl font-black mb-4 text-white">Why Tour Matters</h3>
                    <p className="text-white/95 mb-6 leading-relaxed text-lg">
                      A tour isn't just about seeing a space—it's about feeling the energy, 
                      meeting the people who will nurture your child, and witnessing the 
                      NTC methodology in action. Most parents know within the first 10 minutes 
                      if TALENTA.KIDS is the right fit.
                    </p>
                    <div className="space-y-3">
                      {[
                        "See real programs happening live",
                        "Ask specific questions about your child",
                        "Experience our premium environment",
                        "Meet the team personally"
                      ].map((point, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <CheckCircle2 className="w-6 h-6 text-white shrink-0" />
                          <span className="text-white font-medium">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                <Card className="p-8 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800">
                  <h3 className="font-display text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">Have Questions?</h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    Not ready to book yet? We're here to help. Contact us with any questions 
                    about our programs, pricing, or enrollment process.
                  </p>
                  <Button asChild variant="outline" size="lg" className="w-full h-14 border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-white font-bold rounded-2xl transition-all">
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </Card>
              </div>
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