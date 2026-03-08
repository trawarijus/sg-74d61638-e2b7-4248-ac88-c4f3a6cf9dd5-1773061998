import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Brain, Lightbulb, Target, Zap, ArrowRight, Check } from "lucide-react";

export default function Approach() {
  return (
    <>
      <SEO
        title="Our Approach - TALENTA.KIDS"
        description="Learn about the NTC-inspired methodology that makes TALENTA.KIDS different from traditional daycare centers."
      />

      <Navigation />

      <div className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-pink-50 to-amber-50 dark:from-violet-950 dark:via-pink-950 dark:to-amber-950 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-violet-900 via-pink-900 to-amber-900 dark:from-violet-100 dark:via-pink-100 dark:to-amber-100 bg-clip-text text-transparent">
                The Science Behind Intelligent Play
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                Our NTC-inspired approach transforms ordinary moments into extraordinary developmental opportunities. Here's how we do it.
              </p>
            </div>
          </div>
        </section>

        {/* The NTC Method */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">What is the NTC Method?</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                The Nikola Tesla Center (NTC) approach is based on neuroscience research showing that children learn best through discovery, association, and multi-sensory engagement.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <Card className="p-8">
                <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/30 rounded-2xl flex items-center justify-center mb-6">
                  <Brain className="w-8 h-8 text-violet-600 dark:text-violet-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Discovery-Based Learning</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Children don't memorize facts—they discover principles. We create environments where the "aha!" moment happens naturally, cementing knowledge permanently.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Self-directed exploration</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Guided curiosity</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Failure as learning</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8">
                <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-2xl flex items-center justify-center mb-6">
                  <Lightbulb className="w-8 h-8 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Associative Intelligence</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  The NTC method teaches children to connect concepts across domains—math becomes music, art becomes geometry, movement becomes storytelling.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Cross-domain thinking</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Pattern recognition</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Creative connections</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8">
                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Multi-Sensory Engagement</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Learning happens faster and deeper when multiple senses are engaged. We architect experiences that involve touch, sight, sound, and movement simultaneously.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Tactile exploration</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Visual-spatial activities</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Kinesthetic learning</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Cognitive Load Optimization</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  We challenge children at the edge of their ability—not too easy, not too hard. This "flow state" is where accelerated learning happens.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Age-adapted difficulty</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Progressive challenges</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Individual pacing</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        {/* How It's Different */}
        <section className="py-20 bg-violet-50 dark:bg-violet-950/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">
                Traditional Daycare vs. TALENTA.KIDS
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <Card className="p-8 bg-white dark:bg-gray-900">
                <h3 className="text-2xl font-bold mb-6 text-gray-500 dark:text-gray-400">Traditional Daycare</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-xl shrink-0">✗</span>
                    <span className="text-gray-600 dark:text-gray-400">Focus on supervision and time-passing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-xl shrink-0">✗</span>
                    <span className="text-gray-600 dark:text-gray-400">Unstructured or repetitive activities</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-xl shrink-0">✗</span>
                    <span className="text-gray-600 dark:text-gray-400">Screen time as a convenience tool</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-xl shrink-0">✗</span>
                    <span className="text-gray-600 dark:text-gray-400">Minimal parent communication</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-xl shrink-0">✗</span>
                    <span className="text-gray-600 dark:text-gray-400">One-size-fits-all approach</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-violet-100 via-pink-100 to-amber-100 dark:from-violet-950 dark:via-pink-950 dark:to-amber-950 border-2 border-violet-200 dark:border-violet-800">
                <h3 className="text-2xl font-bold mb-6 text-violet-900 dark:text-violet-100">TALENTA.KIDS</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl shrink-0">✓</span>
                    <span className="font-medium">Structured cognitive development daily</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl shrink-0">✓</span>
                    <span className="font-medium">NTC-inspired intelligent play methodology</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl shrink-0">✓</span>
                    <span className="font-medium">Zero empty screen time, 100% active engagement</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl shrink-0">✓</span>
                    <span className="font-medium">Weekly progress updates and transparency</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl shrink-0">✓</span>
                    <span className="font-medium">Age-adapted development tracks</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Curriculum Philosophy */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-center">Our Curriculum Philosophy</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                We believe childhood is not a preparation phase for "real life"—it IS real life. Every moment matters. Every interaction shapes the brain. Every challenge builds confidence.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                That's why our curriculum doesn't separate "learning time" from "play time." At TALENTA.KIDS, they are one and the same. When a child builds a tower with blocks, they're not just playing—they're developing spatial reasoning, physics intuition, and problem-solving skills.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                When they collaborate on a group art project, they're not just making a mess—they're practicing negotiation, empathy, and creative expression. This is intelligent play. This is the TALENTA.KIDS difference.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-violet-900 via-pink-900 to-amber-900 text-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              See Our Approach in Action
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Schedule a tour and watch how intelligent play transforms your child's day.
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