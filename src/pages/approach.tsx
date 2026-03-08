import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Lightbulb, Target, TrendingUp, Zap, Users, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function Approach() {
  return (
    <>
      <SEO
        title="Our Approach - TALENTA.KIDS"
        description="Discover the NTC-inspired methodology behind TALENTA.KIDS: intelligent play, discovery-based learning, and scientifically-proven child development techniques."
      />

      <Navigation />

      <div className="min-h-screen bg-white dark:bg-gray-950">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-gradient-to-br from-white via-brand-purple/5 to-brand-green/5 dark:from-gray-950 dark:via-brand-purple/10 dark:to-brand-green/10">
          <div className="absolute top-10 right-10 w-[600px] h-[600px] bg-brand-green/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-brand-yellow/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
            <div className="max-w-4xl">
              <Badge className="bg-brand-purple text-white px-6 py-2 text-base font-bold mb-6 shadow-lg shadow-brand-purple/30">
                The NTC Approach
              </Badge>
              
              <h1 className="font-display text-6xl lg:text-7xl font-black mb-8 leading-[1.05]">
                The Science Behind{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-brand-green via-brand-purple to-brand-yellow bg-clip-text text-transparent">
                    Intelligent Play
                  </span>
                  <span className="absolute -bottom-3 left-0 w-full h-4 bg-brand-yellow/40 rounded-full blur-md" />
                </span>
              </h1>
              
              <p className="text-2xl text-gray-700 dark:text-gray-300 leading-relaxed mb-10">
                Our methodology is based on neuroscience research from the Nikola Tesla Center (NTC), 
                combining cognitive psychology, discovery-based learning, and multi-sensory engagement 
                to create compound developmental growth.
              </p>

              <Button asChild size="lg" className="bg-brand-green hover:bg-brand-green/90 text-white font-bold text-lg px-10 py-7 rounded-2xl shadow-xl shadow-brand-green/30">
                <Link href="/tour">
                  See It In Action <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* What is NTC */}
        <section className="py-24 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <Badge className="bg-brand-green text-white px-4 py-2 mb-4">The Foundation</Badge>
                <h2 className="font-display text-5xl font-black mb-6 leading-tight">
                  What is the{" "}
                  <span className="text-brand-green">NTC Methodology</span>?
                </h2>
                <div className="space-y-4 text-lg text-gray-700 dark:text-gray-300">
                  <p>
                    The Nikola Tesla Center (NTC) approach is a research-backed framework developed 
                    by cognitive scientists and educators focused on how children actually learn—through 
                    discovery, association, and multi-sensory engagement.
                  </p>
                  <p>
                    Unlike traditional "sit-and-listen" education, NTC recognizes that a child's brain 
                    is wired for exploration. When children discover patterns themselves, neural pathways 
                    form stronger and faster than any lecture could create.
                  </p>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">
                    At TALENTA.KIDS, we've adapted this methodology specifically for ages 3-12, 
                    creating an environment where discovery feels like magic.
                  </p>
                </div>
              </div>

              <Card className="p-10 bg-gradient-to-br from-brand-green/10 via-white to-brand-purple/10 dark:from-brand-green/20 dark:via-gray-900 dark:to-brand-purple/20 border-2 border-brand-green">
                <h3 className="font-display text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">Core NTC Principles</h3>
                <div className="space-y-4">
                  {[
                    { icon: Brain, title: "Associative Intelligence", desc: "Building connections between concepts naturally" },
                    { icon: Lightbulb, title: "Discovery-First Learning", desc: "Children find answers through guided exploration" },
                    { icon: Zap, title: "Multi-Sensory Engagement", desc: "Activating visual, auditory, and kinesthetic learning" },
                    { icon: TrendingUp, title: "Compound Growth", desc: "Each skill builds exponentially on previous ones" }
                  ].map((principle, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-brand-green/20 flex items-center justify-center shrink-0">
                        <principle.icon className="w-6 h-6 text-brand-green" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-1">{principle.title}</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">{principle.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* How We Apply It */}
        <section className="py-24 bg-gradient-to-br from-brand-yellow/5 via-white to-brand-purple/5 dark:from-brand-yellow/10 dark:via-gray-950 dark:to-brand-purple/10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <Badge className="bg-brand-purple text-white px-6 py-2 text-base font-bold mb-6">
                In Practice
              </Badge>
              <h2 className="font-display text-5xl font-black mb-6">
                How NTC Comes to Life at TALENTA.KIDS
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                Every activity is intentionally designed around these neuroscience principles, 
                transforming abstract theory into tangible developmental wins.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  color: "green",
                  title: "Structured Environment",
                  description: "We create spaces and activities that naturally invite exploration—puzzles that look like toys, movement courses that feel like adventure."
                },
                {
                  step: "02",
                  color: "purple",
                  title: "Guided Discovery",
                  description: "Educators don't give answers—they ask questions. 'What happens if we try this?' 'Can you find another way?' Children arrive at conclusions themselves."
                },
                {
                  step: "03",
                  color: "yellow",
                  title: "Reinforce & Expand",
                  description: "Once a child masters a concept, we immediately layer complexity, creating continuous growth momentum."
                }
              ].map((step, i) => (
                <Card key={i} className="p-10 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 hover:border-brand-purple hover:shadow-2xl transition-all duration-300">
                  <Badge className={`bg-brand-${step.color} text-white px-6 py-2 text-2xl font-black mb-6`}>
                    {step.step}
                  </Badge>
                  <h3 className="font-display text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
                    {step.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {step.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Real Examples */}
        <section className="py-24 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="font-display text-5xl font-black mb-6">
                From Theory to Reality
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                Here's what NTC-inspired intelligent play actually looks like in a child's day:
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  activity: "Morning Logic Session",
                  traditional: "Worksheets with simple addition problems",
                  ntc: "Pattern-building with physical blocks where children discover that 3 reds + 2 blues always equals 5 total—then apply it to real scenarios",
                  outcome: "Deep understanding of mathematical relationships, not just memorization"
                },
                {
                  activity: "Kinetic Development",
                  traditional: "Free play on playground equipment",
                  ntc: "Obstacle courses requiring sequencing (crawl, jump, balance) where each success unlocks the next challenge level",
                  outcome: "Motor skills + problem-solving + confidence in one integrated experience"
                },
                {
                  activity: "Creative Expression",
                  traditional: "Copy a teacher's art example",
                  ntc: "Explore different textures, colors, and materials with prompts like 'How can you show happiness without drawing a face?'",
                  outcome: "Original thinking, emotional vocabulary, and creative confidence"
                }
              ].map((example, i) => (
                <Card key={i} className="p-10 bg-gradient-to-r from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 border-2 border-gray-100 dark:border-gray-800">
                  <div className="grid lg:grid-cols-3 gap-8">
                    <div>
                      <Badge className="bg-brand-green text-white px-4 py-2 mb-4 font-bold">
                        {example.activity}
                      </Badge>
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Traditional Approach:</p>
                          <p className="text-gray-700 dark:text-gray-300">{example.traditional}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-semibold text-brand-purple mb-2">NTC at TALENTA.KIDS:</p>
                      <p className="text-gray-900 dark:text-gray-100 font-medium leading-relaxed">
                        {example.ntc}
                      </p>
                    </div>
                    
                    <div className="bg-brand-purple/5 dark:bg-brand-purple/10 p-6 rounded-2xl">
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">Result:</p>
                      <p className="text-gray-700 dark:text-gray-300">
                        {example.outcome}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why It Works */}
        <section className="py-24 bg-gradient-to-br from-brand-green/5 via-white to-brand-yellow/5 dark:from-brand-green/10 dark:via-gray-950 dark:to-brand-yellow/10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <Badge className="bg-brand-yellow text-gray-900 px-6 py-2 text-base font-bold mb-6">
                The Neuroscience
              </Badge>
              <h2 className="font-display text-5xl font-black mb-6">
                Why This Approach Creates Lasting Change
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              <Card className="p-10 bg-white dark:bg-gray-900 border-2 border-brand-green">
                <Sparkles className="w-12 h-12 text-brand-green mb-6" />
                <h3 className="font-display text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
                  Stronger Neural Pathways
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                  When children discover concepts themselves, the brain creates deeper connections 
                  than when information is passively received. This is why NTC-based learning "sticks" 
                  better than traditional instruction.
                </p>
                <div className="space-y-3">
                  {[
                    "Self-discovered knowledge = permanent retention",
                    "Multi-sensory engagement activates more brain regions",
                    "Pattern recognition builds transferable intelligence"
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">{point}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-10 bg-white dark:bg-gray-900 border-2 border-brand-purple">
                <Users className="w-12 h-12 text-brand-purple mb-6" />
                <h3 className="font-display text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
                  Intrinsic Motivation
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                  Discovery-based learning taps into children's natural curiosity. They want to solve 
                  the puzzle, master the movement, complete the challenge—not because they're told to, 
                  but because it's genuinely engaging.
                </p>
                <div className="space-y-3">
                  {[
                    "Learning becomes self-reinforcing",
                    "Confidence grows with every small win",
                    "Develops lifelong love of learning"
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-brand-purple shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">{point}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-r from-brand-green via-brand-purple to-brand-yellow relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
          
          <div className="relative max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-display text-5xl lg:text-6xl font-black mb-8 text-white">
              Experience NTC-Inspired Learning Firsthand
            </h2>
            <p className="text-2xl text-white/95 mb-12 leading-relaxed">
              See how we transform playtime into brain-building time. 
              Schedule a tour and watch our approach in action.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild size="lg" className="bg-white text-brand-green hover:bg-gray-100 font-bold text-xl px-12 py-8 rounded-2xl shadow-2xl">
                <Link href="/tour">
                  Schedule Your Tour <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-4 border-white text-white hover:bg-white/20 font-bold text-xl px-12 py-8 rounded-2xl">
                <Link href="/programs">
                  View Programs
                </Link>
              </Button>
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