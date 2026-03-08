import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Heart, Shield, Star, Users, Award, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <>
      <SEO
        title="About Us - TALENTA.KIDS"
        description="Meet the team and philosophy behind TALENTA.KIDS - where expert-led development meets joyful childhood experiences."
      />

      <Navigation />

      <div className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-pink-50 to-amber-50 dark:from-violet-950 dark:via-pink-950 dark:to-amber-950 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-violet-900 via-pink-900 to-amber-900 dark:from-violet-100 dark:via-pink-100 dark:to-amber-100 bg-clip-text text-transparent">
                Built by Parents, Led by Experts, Designed for Your Child
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                TALENTA.KIDS was born from a simple belief: children deserve more than supervision. They deserve an environment that actively nurtures their intelligence, creativity, and confidence.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">The TALENTA.KIDS Story</h2>
                <div className="space-y-4 text-lg text-gray-600 dark:text-gray-400">
                  <p>
                    We started TALENTA.KIDS because we experienced the same frustration so many parents face: dropping your child off at a facility that promised "care" but delivered only passive supervision.
                  </p>
                  <p>
                    We watched children spend hours in front of screens, engaged in unstructured play with little developmental purpose, and came home with nothing new to show for their day.
                  </p>
                  <p>
                    We knew there had to be a better way—a place where children could thrive cognitively, physically, emotionally, and socially. A place where "daycare" felt like an investment, not just a necessity.
                  </p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    So we built it. TALENTA.KIDS is what we wished existed for our own children.
                  </p>
                </div>
              </div>
              <Card className="p-8 bg-gradient-to-br from-violet-100 via-pink-100 to-amber-100 dark:from-violet-950 dark:via-pink-950 dark:to-amber-950 border-2">
                <h3 className="text-2xl font-bold mb-4">Our Founding Principles</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-amber-600 shrink-0 mt-1" />
                    <span>Every child has untapped genius waiting to be discovered</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-amber-600 shrink-0 mt-1" />
                    <span>Play is not frivolous—it's the foundation of all learning</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-amber-600 shrink-0 mt-1" />
                    <span>Parents deserve total transparency and peace of mind</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-amber-600 shrink-0 mt-1" />
                    <span>Development is holistic: mind, body, heart, and spirit</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-violet-50 dark:bg-violet-950/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">What We Stand For</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                These are the non-negotiable values that guide every decision we make at TALENTA.KIDS.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-violet-600 dark:text-violet-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">Child-Centered</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Every program, every activity, every moment is designed with the child's growth and joy at the center.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">Safety First</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Premium facilities, vetted staff, and rigorous safety protocols ensure your child is always protected.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">Excellence</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We refuse to settle for "good enough." Every detail matters in creating an exceptional environment.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">Partnership</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We see parents as partners in their child's development, not customers to serve.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Team Section */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">Meet Our Expert Team</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Every team member at TALENTA.KIDS is carefully selected for their expertise, warmth, and genuine passion for child development.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="p-8">
                <div className="w-24 h-24 bg-gradient-to-br from-violet-400 to-pink-400 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold text-center mb-2">Dr. Maria Santos</h3>
                <p className="text-center text-violet-600 dark:text-violet-400 font-medium mb-4">Director of Programs</p>
                <p className="text-gray-600 dark:text-gray-400 text-center">
                  PhD in Child Development. 15+ years designing cognitive enrichment programs for early childhood.
                </p>
              </Card>

              <Card className="p-8">
                <div className="w-24 h-24 bg-gradient-to-br from-pink-400 to-amber-400 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold text-center mb-2">James Rodriguez</h3>
                <p className="text-center text-pink-600 dark:text-pink-400 font-medium mb-4">Movement & Kinetics Coach</p>
                <p className="text-gray-600 dark:text-gray-400 text-center">
                  Certified physical development specialist with a focus on motor skill acquisition in children.
                </p>
              </Card>

              <Card className="p-8">
                <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-green-400 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold text-center mb-2">Lisa Chen</h3>
                <p className="text-center text-amber-600 dark:text-amber-400 font-medium mb-4">Creative Arts Director</p>
                <p className="text-gray-600 dark:text-gray-400 text-center">
                  Award-winning educator specializing in expressive arts and emotional intelligence development.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-violet-900 via-pink-900 to-amber-900 text-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Experience the TALENTA.KIDS Difference
            </h2>
            <p className="text-xl mb-8 opacity-90">
              See our facility, meet our team, and discover how we can help your child thrive.
            </p>
            <Button size="lg" asChild className="text-lg px-8 py-6 bg-white text-violet-900 hover:bg-gray-100">
              <Link href="/tour">
                Schedule Your Private Tour
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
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