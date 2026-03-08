import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Users, Zap, Heart, CheckCircle2, ArrowRight, Sparkles, Target, TrendingUp, Shield } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <SEO
        title="TALENTA.KIDS - Premium Child Development Center"
        description="Where Intelligent Play Meets Infinite Potential. NTC-inspired cognitive development for children aged 3-12. More than care. Complete cognitive development."
      />

      <Navigation />

      <div className="min-h-screen">
        {/* Hero Section - Asymmetric Layout */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white dark:bg-gray-950">
          {/* Decorative Elements */}
          <div className="absolute top-20 right-10 w-72 h-72 bg-brand-purple/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-brand-yellow/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-brand-green text-white px-4 py-2 text-sm font-medium">
                Premium Child Development
              </Badge>
              
              <h1 className="font-display text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                Don't Just Watch Them{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-brand-green via-brand-purple to-brand-yellow bg-clip-text text-transparent">
                    Grow
                  </span>
                  <span className="absolute -bottom-2 left-0 w-full h-3 bg-brand-yellow/30 rounded-full blur-sm" />
                </span>
                . Help Them Thrive.
              </h1>
              
              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-xl">
                The modern center for children aged 3-12 where every hour builds cognitive strength, 
                physical confidence, and creative intelligence through NTC-inspired intelligent play.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-brand-green hover:bg-brand-green/90 text-white font-semibold text-lg px-8 py-6 rounded-2xl shadow-lg shadow-brand-green/30">
                  <Link href="/tour">
                    Schedule Your Private Tour <ArrowRight className="ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-2 border-gray-900 dark:border-gray-100 font-semibold text-lg px-8 py-6 rounded-2xl">
                  <Link href="/programs">
                    Explore Programs
                  </Link>
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full bg-brand-green border-2 border-white dark:border-gray-950" />
                  <div className="w-10 h-10 rounded-full bg-brand-purple border-2 border-white dark:border-gray-950" />
                  <div className="w-10 h-10 rounded-full bg-brand-yellow border-2 border-white dark:border-gray-950" />
                  <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white dark:border-gray-950 flex items-center justify-center text-xs font-bold">
                    +50
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">Thriving Children</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Developing daily</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-brand-green/20 via-brand-purple/20 to-brand-yellow/20 backdrop-blur-sm border border-gray-200 dark:border-gray-800">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    <Sparkles className="w-20 h-20 mx-auto text-brand-purple" />
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      Your Child's Development Journey Starts Here
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Floating Stats */}
              <Card className="absolute -bottom-6 -left-6 p-4 bg-white dark:bg-gray-900 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">100%</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Parent Satisfaction</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Problem Agitation - Split Design */}
        <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <Badge className="bg-brand-purple text-white px-4 py-2">The Problem</Badge>
                <h2 className="font-display text-4xl lg:text-5xl font-bold leading-tight">
                  Standard Daycare Just{" "}
                  <span className="text-brand-purple">Passes the Time</span>
                </h2>
                <div className="space-y-4 text-lg text-gray-700 dark:text-gray-300">
                  <p>You want the best for your child, but traditional daycare centers focus on supervision, not development.</p>
                  <p>Screen time is up. True developmental stimulation is down. Individual attention is minimal.</p>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">And every hour spent there is an hour your child isn't growing their full potential.</p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { icon: "😔", title: "Working-Parent Guilt", desc: "Feeling like your child is just being 'watched' instead of developing" },
                  { icon: "📱", title: "Passive Screen Time", desc: "Empty entertainment instead of active cognitive engagement" },
                  { icon: "🤷", title: "Zero Progress Visibility", desc: "Never knowing if your child is actually learning and growing" },
                  { icon: "💭", title: "Developmental Uncertainty", desc: "Wondering if they're building the right skills for their future" }
                ].map((item, i) => (
                  <Card key={i} className="p-6 bg-white dark:bg-gray-900 border-l-4 border-brand-purple">
                    <div className="flex gap-4">
                      <span className="text-3xl">{item.icon}</span>
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-1">{item.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Solution - The Mechanism */}
        <section className="py-24 bg-white dark:bg-gray-950 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-green/5 via-transparent to-brand-purple/5" />
          
          <div className="relative max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Badge className="bg-brand-green text-white px-4 py-2 mb-4">The Solution</Badge>
              <h2 className="font-display text-5xl lg:text-6xl font-bold mb-6">
                Welcome to{" "}
                <span className="bg-gradient-to-r from-brand-green via-brand-purple to-brand-yellow bg-clip-text text-transparent">
                  Intelligent Play
                </span>
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                The NTC-inspired methodology that transforms every moment into measurable cognitive, 
                physical, and emotional growth—all disguised as joyful play.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Brain,
                  color: "green",
                  title: "Cognitive Engine",
                  desc: "Logic puzzles and problem-solving that build neural pathways without feeling like schoolwork"
                },
                {
                  icon: Zap,
                  color: "purple",
                  title: "Kinetic Growth",
                  desc: "Structured movement developing coordination, focus, and physical confidence"
                },
                {
                  icon: Sparkles,
                  color: "yellow",
                  title: "Creative Expression",
                  desc: "Art, speech, and communication exercises helping children articulate thoughts clearly"
                },
                {
                  icon: Users,
                  color: "green",
                  title: "Social Dynamics",
                  desc: "Guided socialization teaching empathy, conflict resolution, and teamwork"
                }
              ].map((pillar, i) => (
                <Card key={i} className={`p-8 bg-gradient-to-br from-brand-${pillar.color}-light to-white dark:from-brand-${pillar.color}-light dark:to-gray-900 border-2 border-brand-${pillar.color}/20 hover:border-brand-${pillar.color} transition-all duration-300 hover:-translate-y-2`}>
                  <div className={`w-14 h-14 rounded-2xl bg-brand-${pillar.color}/10 flex items-center justify-center mb-4`}>
                    <pillar.icon className={`w-7 h-7 text-brand-${pillar.color}`} />
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-gray-100">{pillar.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{pillar.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Parent Benefits - Bento Grid */}
        <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Badge className="bg-brand-purple text-white px-4 py-2 mb-4">For Parents</Badge>
              <h2 className="font-display text-5xl font-bold mb-6">
                Total Peace of Mind,{" "}
                <span className="text-brand-purple">Zero Guilt</span>
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                Work with confidence knowing your child is in an environment that's actually better 
                for their development than staying home.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Shield,
                  title: "Eradicate Working-Parent Guilt",
                  desc: "Know your child is developing faster here than anywhere else",
                  stat: "100% guilt-free"
                },
                {
                  icon: Target,
                  title: "Measurable Progress",
                  desc: "Weekly updates showing clear improvements in speech, logic, and coordination",
                  stat: "Weekly reports"
                },
                {
                  icon: CheckCircle2,
                  title: "Zero Empty Screen Time",
                  desc: "Replace passive scrolling with active brain-building discovery",
                  stat: "0% screens"
                },
                {
                  icon: Heart,
                  title: "Consolidated Development",
                  desc: "Logic tutor + movement coach + art teacher in one seamless routine",
                  stat: "All-in-one"
                },
                {
                  icon: Sparkles,
                  title: "Individual Attention",
                  desc: "Small groups ensuring every child is truly seen and understood",
                  stat: "6:1 ratio"
                },
                {
                  icon: TrendingUp,
                  title: "Visible Transformation",
                  desc: "See the difference in how they speak, solve problems, and interact",
                  stat: "30-day results"
                }
              ].map((benefit, i) => (
                <Card key={i} className="p-8 bg-white dark:bg-gray-900 border-2 border-transparent hover:border-brand-purple transition-all duration-300 group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-brand-purple/10 flex items-center justify-center group-hover:bg-brand-purple group-hover:text-white transition-colors">
                      <benefit.icon className="w-7 h-7 text-brand-purple group-hover:text-white" />
                    </div>
                    <Badge className="bg-brand-yellow text-gray-900 font-semibold">{benefit.stat}</Badge>
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-gray-100">{benefit.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{benefit.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials - Masonry Style */}
        <section className="py-24 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Badge className="bg-brand-green text-white px-4 py-2 mb-4">Real Results</Badge>
              <h2 className="font-display text-5xl font-bold mb-6">
                What Parents Are Saying
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  quote: "My 5-year-old went from struggling with focus to solving complex puzzles independently in just 8 weeks. The transformation is unreal.",
                  author: "Sarah M.",
                  role: "Parent of Emma, 5"
                },
                {
                  quote: "I used to feel guilty dropping him off. Now I feel guilty picking him up early—he never wants to leave!",
                  author: "Michael R.",
                  role: "Parent of Lucas, 7"
                },
                {
                  quote: "The weekly progress reports are incredible. I can actually see her vocabulary expanding, her confidence building. Worth every penny.",
                  author: "Jennifer K.",
                  role: "Parent of Sophia, 4"
                },
                {
                  quote: "TALENTA.KIDS replaced our speech therapist, our gymnastics class, and our art lessons. And the results are better than all three combined.",
                  author: "David L.",
                  role: "Parent of Noah, 6"
                },
                {
                  quote: "My daughter used to be shy and withdrawn. Now she's leading group activities and making friends effortlessly. The social development is remarkable.",
                  author: "Amanda T.",
                  role: "Parent of Olivia, 8"
                },
                {
                  quote: "This isn't daycare. This is an investment in my child's cognitive future. Best decision we've made as parents.",
                  author: "Robert H.",
                  role: "Parent of Ethan, 9"
                }
              ].map((testimonial, i) => (
                <Card key={i} className="p-8 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 border-2 border-gray-100 dark:border-gray-800">
                  <div className="mb-4">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-brand-yellow text-xl">★</span>
                      ))}
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed italic">"{testimonial.quote}"</p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                    <div className="w-10 h-10 rounded-full bg-brand-green" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-gray-100">{testimonial.author}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section - Bold & Direct */}
        <section className="py-24 bg-gradient-to-br from-brand-green via-brand-purple to-brand-yellow relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
          
          <div className="relative max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-display text-5xl lg:text-6xl font-black mb-6 text-white">
              Give Your Child the Ultimate Developmental Advantage
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Limited spots available. Schedule your private tour today and discover why 
              TALENTA.KIDS is the choice of discerning parents who refuse to settle for ordinary daycare.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-brand-green hover:bg-gray-100 font-bold text-lg px-10 py-7 rounded-2xl shadow-2xl">
                <Link href="/tour">
                  Schedule Your Private Tour <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white/10 font-bold text-lg px-10 py-7 rounded-2xl">
                <Link href="/programs">
                  View Programs & Pricing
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
                <h3 className="font-display text-2xl font-bold text-white mb-4">TALENTA.KIDS</h3>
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