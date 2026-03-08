import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Clock, Users, CheckCircle, ArrowRight } from "lucide-react";

export default function Tour() {
  return (
    <>
      <SEO
        title="Schedule a Tour - TALENTA.KIDS"
        description="Book your private tour of TALENTA.KIDS and see our NTC-inspired programs in action. Experience the difference firsthand."
      />

      <Navigation />

      <div className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-pink-50 to-amber-50 dark:from-violet-950 dark:via-pink-950 dark:to-amber-950 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-violet-900 via-pink-900 to-amber-900 dark:from-violet-100 dark:via-pink-100 dark:to-amber-100 bg-clip-text text-transparent">
                See the TALENTA.KIDS Difference for Yourself
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                Book your private tour and watch our NTC-inspired programs in action. Meet our team, explore our facility, and discover why parents choose TALENTA.KIDS.
              </p>
            </div>
          </div>
        </section>

        {/* What to Expect */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">What to Expect on Your Tour</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Your private tour is designed to give you complete transparency into how TALENTA.KIDS transforms your child's day.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-violet-600 dark:text-violet-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">Meet the Team</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Connect with our expert educators and see why parents trust us with their children's development.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">See Programs Live</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Watch our NTC cognitive sessions, kinetic growth activities, and creative workshops in real-time.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">Tour the Facility</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Explore our premium, safety-optimized spaces designed specifically for developmental growth.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">Ask Questions</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Get all your questions answered about enrollment, programs, schedules, and our approach.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Booking Form */}
        <section className="py-20 bg-violet-50 dark:bg-violet-950/20">
          <div className="max-w-4xl mx-auto px-6">
            <Card className="p-8 lg:p-12">
              <h2 className="text-3xl font-bold mb-2 text-center">Schedule Your Private Tour</h2>
              <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
                Fill out the form below and we'll contact you within 24 hours to confirm your tour time.
              </p>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="parentFirstName" className="block text-sm font-medium mb-2">
                      Parent First Name *
                    </label>
                    <Input id="parentFirstName" placeholder="John" required />
                  </div>
                  <div>
                    <label htmlFor="parentLastName" className="block text-sm font-medium mb-2">
                      Parent Last Name *
                    </label>
                    <Input id="parentLastName" placeholder="Smith" required />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <Input id="email" type="email" placeholder="john.smith@example.com" required />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Phone Number *
                    </label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" required />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="childName" className="block text-sm font-medium mb-2">
                      Child's Name *
                    </label>
                    <Input id="childName" placeholder="Emma" required />
                  </div>
                  <div>
                    <label htmlFor="childAge" className="block text-sm font-medium mb-2">
                      Child's Age *
                    </label>
                    <Input id="childAge" placeholder="5 years old" required />
                  </div>
                </div>

                <div>
                  <label htmlFor="preferredDate" className="block text-sm font-medium mb-2">
                    Preferred Tour Date
                  </label>
                  <Input id="preferredDate" type="date" />
                </div>

                <div>
                  <label htmlFor="preferredTime" className="block text-sm font-medium mb-2">
                    Preferred Time
                  </label>
                  <select
                    id="preferredTime"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-950"
                  >
                    <option value="">Select a time</option>
                    <option value="9:00">9:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="2:00">2:00 PM</option>
                    <option value="3:00">3:00 PM</option>
                    <option value="4:00">4:00 PM</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="additionalInfo" className="block text-sm font-medium mb-2">
                    Additional Information or Questions
                  </label>
                  <Textarea
                    id="additionalInfo"
                    placeholder="Tell us about any specific interests, concerns, or questions you have..."
                    rows={4}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-violet-600 hover:bg-violet-700">
                  Request Tour
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>

                <p className="text-sm text-center text-gray-600 dark:text-gray-400">
                  We'll contact you within 24 hours to confirm your tour date and time.
                </p>
              </form>
            </Card>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">What Parents Say After Their Tour</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-8">
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "The tour completely changed my perspective. This isn't a daycare—it's a developmental advantage. I enrolled on the spot."
                </p>
                <p className="font-semibold">— Rachel T.</p>
              </Card>

              <Card className="p-8">
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "Seeing the NTC cognitive sessions in action was incredible. My daughter was engaged, challenged, and having the time of her life."
                </p>
                <p className="font-semibold">— David M.</p>
              </Card>

              <Card className="p-8">
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "I've toured five centers. TALENTA.KIDS is in a league of its own. The team, the programs, the philosophy—everything is exceptional."
                </p>
                <p className="font-semibold">— Jennifer L.</p>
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