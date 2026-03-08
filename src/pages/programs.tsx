import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Zap, Palette, Users, Target, CheckCircle2, ArrowRight, Sparkles, TrendingUp, Clock, Award } from "lucide-react";
import Link from "next/link";

export default function Programs() {
  return (
    <>
      <SEO
        title="Programs - TALENTA.KIDS"
        description="Explore our age-adapted development tracks: Cognitive Engine, Kinetic Growth, Creative Expression, Social Dynamics, and Emotional Intelligence."
      />

      <Navigation />

      <div className="min-h-screen bg-white dark:bg-gray-950">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-gradient-to-br from-white via-brand-green/5 to-brand-purple/5 dark:from-gray-950 dark:via-brand-green/10 dark:to-brand-purple/10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-brand-yellow/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-brand-purple/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
            <div className="max-w-4xl">
              <Badge className="bg-brand-green text-white px-6 py-2 text-base font-bold mb-6 shadow-lg shadow-brand-green/30">
                5 Development Tracks
              </Badge>
              
              <h1 className="font-display text-6xl lg:text-7xl font-black mb-8 leading-[1.05]">
                Where Every Hour{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-brand-green via-brand-purple to-brand-yellow bg-clip-text text-transparent">
                    Builds Brilliance
                  </span>
                  <span className="absolute -bottom-3 left-0 w-full h-4 bg-brand-yellow/40 rounded-full blur-md" />
                </span>
              </h1>
              
              <p className="text-2xl text-gray-700 dark:text-gray-300 leading-relaxed mb-10">
                Five integrated development pillars designed to transform your child from curious 
                to confident, from hesitant to articulate, from passive to unstoppable.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-brand-green hover:bg-brand-green/90 text-white font-bold text-lg px-10 py-7 rounded-2xl shadow-xl shadow-brand-green/30">
                  <Link href="/tour">
                    Schedule Your Tour <ArrowRight className="ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-2 border-gray-900 dark:border-gray-100 hover:bg-gray-50 dark:hover:bg-gray-900 font-bold text-lg px-10 py-7 rounded-2xl">
                  <Link href="/contact">
                    Ask Questions
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Program Overview Grid */}
        <section className="py-24 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="font-display text-5xl font-black mb-6">
                The Complete Development Ecosystem
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                Each program is scientifically designed to work together, creating compound growth 
                across cognitive, physical, creative, and social dimensions.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: Brain,
                  color: "green",
                  title: "Cognitive Engine",
                  tagline: "Build Neural Pathways",
                  description: "Logic puzzles, pattern recognition, and problem-solving exercises that strengthen associative thinking and analytical skills.",
                  outcomes: ["Enhanced focus", "Faster problem-solving", "Improved memory retention"]
                },
                {
                  icon: Zap,
                  color: "purple",
                  title: "Kinetic Growth",
                  tagline: "Master Movement",
                  description: "Structured physical development improving coordination, balance, spatial awareness, and motor control through purposeful play.",
                  outcomes: ["Better coordination", "Physical confidence", "Body awareness"]
                },
                {
                  icon: Palette,
                  color: "yellow",
                  title: "Creative Expression",
                  tagline: "Unlock Imagination",
                  description: "Art, music, storytelling, and creative exploration that develops self-expression and divergent thinking capabilities.",
                  outcomes: ["Artistic confidence", "Emotional articulation", "Original thinking"]
                },
                {
                  icon: Users,
                  color: "green",
                  title: "Social Dynamics",
                  tagline: "Build Connections",
                  description: "Guided peer interaction teaching empathy, conflict resolution, sharing, and collaborative problem-solving in safe contexts.",
                  outcomes: ["Strong friendships", "Conflict resolution", "Team collaboration"]
                },
                {
                  icon: Target,
                  color: "purple",
                  title: "Emotional Intelligence",
                  tagline: "Develop Resilience",
                  description: "Emotional regulation, self-awareness, and confidence-building activities that create emotionally secure, resilient children.",
                  outcomes: ["Self-regulation", "Emotional vocabulary", "Inner confidence"]
                }
              ].map((program, i) => (
                <Card key={i} className={`group p-10 bg-gradient-to-br from-white to-brand-${program.color}/5 dark:from-gray-900 dark:to-brand-${program.color}/10 border-2 border-gray-100 dark:border-gray-800 hover:border-brand-${program.color} hover:shadow-2xl hover:shadow-brand-${program.color}/20 transition-all duration-500 hover:-translate-y-2`}>
                  <div className={`w-20 h-20 rounded-3xl bg-brand-${program.color}/10 flex items-center justify-center mb-6 group-hover:bg-brand-${program.color} group-hover:scale-110 transition-all duration-300`}>
                    <program.icon className={`w-10 h-10 text-brand-${program.color} group-hover:text-white transition-colors`} />
                  </div>
                  
                  <Badge className={`bg-brand-${program.color}/20 text-brand-${program.color} dark:text-brand-${program.color} px-4 py-1 mb-4 font-semibold border border-brand-${program.color}/30`}>
                    {program.tagline}
                  </Badge>
                  
                  <h3 className="font-display text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">
                    {program.title}
                  </h3>
                  
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    {program.description}
                  </p>
                  
                  <div className="space-y-3 pt-6 border-t border-gray-200 dark:border-gray-800">
                    <p className="text-sm font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wide">Key Outcomes:</p>
                    {program.outcomes.map((outcome, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <CheckCircle2 className={`w-5 h-5 text-brand-${program.color} shrink-0`} />
                        <span className="text-gray-700 dark:text-gray-300">{outcome}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Age-Adapted Tracks */}
        <section className="py-24 bg-gradient-to-br from-brand-green/5 via-white to-brand-purple/5 dark:from-brand-green/10 dark:via-gray-950 dark:to-brand-purple/10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <Badge className="bg-brand-purple text-white px-6 py-2 text-base font-bold mb-6 shadow-lg shadow-brand-purple/30">
                Age-Adapted Curriculum
              </Badge>
              <h2 className="font-display text-5xl font-black mb-6">
                Perfectly Calibrated for Every Stage
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                A 3-year-old and a 10-year-old need completely different stimulation. 
                Our programs adapt to each developmental phase with precision.
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  age: "3-5 Years",
                  phase: "Early Discovery",
                  color: "yellow",
                  focus: "Sensory exploration, basic motor skills, emotional vocabulary, and play-based social introduction.",
                  activities: ["Sensory bins", "Basic puzzles", "Circle time", "Movement games", "Art exploration"]
                },
                {
                  age: "6-8 Years",
                  phase: "Active Learning",
                  color: "green",
                  focus: "Logic development, structured sports, creative projects, and collaborative problem-solving.",
                  activities: ["Logic challenges", "Team sports", "Art projects", "Reading activities", "Social games"]
                },
                {
                  age: "9-12 Years",
                  phase: "Advanced Growth",
                  color: "purple",
                  focus: "Complex reasoning, leadership skills, advanced creativity, and emotional regulation mastery.",
                  activities: ["Strategy games", "Leadership roles", "Advanced art", "Debate clubs", "Project planning"]
                }
              ].map((track, i) => (
                <Card key={i} className="p-10 bg-white dark:bg-gray-900 border-l-8 border-brand-${track.color} hover:shadow-2xl transition-shadow duration-300">
                  <div className="grid lg:grid-cols-3 gap-8 items-center">
                    <div>
                      <Badge className={`bg-brand-${track.color}/20 text-brand-${track.color} px-4 py-2 mb-4 font-bold text-lg border border-brand-${track.color}/30`}>
                        {track.age}
                      </Badge>
                      <h3 className="font-display text-3xl font-bold mb-2 text-gray-900 dark:text-gray-100">
                        {track.phase}
                      </h3>
                    </div>
                    
                    <div className="lg:col-span-2">
                      <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                        {track.focus}
                      </p>
                      
                      <div className="flex flex-wrap gap-3">
                        {track.activities.map((activity, idx) => (
                          <Badge key={idx} variant="outline" className="px-4 py-2 text-sm border-gray-300 dark:border-gray-700">
                            {activity}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Daily Schedule Preview */}
        <section className="py-24 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="font-display text-5xl font-black mb-6">
                A Day in the Life at TALENTA.KIDS
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                Every hour is intentionally designed. Zero wasted time. Zero empty screens. 
                100% active engagement and measurable growth.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              {[
                { time: "7:30 - 9:00", activity: "Morning Welcome & Free Play", description: "Gentle transition with open exploration" },
                { time: "9:00 - 10:30", activity: "Cognitive Engine Session", description: "Logic puzzles and problem-solving activities" },
                { time: "10:30 - 11:00", activity: "Snack & Social Time", description: "Guided conversation and peer interaction" },
                { time: "11:00 - 12:30", activity: "Kinetic Growth", description: "Structured movement and motor skill development" },
                { time: "12:30 - 13:30", activity: "Lunch & Rest", description: "Nutrition and quiet time for younger children" },
                { time: "13:30 - 15:00", activity: "Creative Expression Workshop", description: "Art, music, and imaginative play" },
                { time: "15:00 - 16:00", activity: "Social Dynamics Lab", description: "Collaborative games and conflict resolution practice" },
                { time: "16:00 - 18:00", activity: "Flexible Project Time & Pick-up", description: "Extended projects or outdoor exploration" }
              ].map((slot, i) => (
                <Card key={i} className="p-8 bg-gradient-to-r from-white via-gray-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-800 hover:border-brand-green transition-colors">
                  <div className="flex items-start gap-6">
                    <div className="shrink-0">
                      <div className="w-24 h-24 rounded-2xl bg-brand-green/10 flex items-center justify-center">
                        <Clock className="w-10 h-10 text-brand-green" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <Badge className="bg-brand-green text-white px-4 py-1 font-bold">
                          {slot.time}
                        </Badge>
                        <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-gray-100">
                          {slot.activity}
                        </h3>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 text-lg">
                        {slot.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Investment Section */}
        <section className="py-24 bg-gradient-to-br from-brand-purple/10 via-white to-brand-yellow/10 dark:from-brand-purple/20 dark:via-gray-950 dark:to-brand-yellow/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <Badge className="bg-brand-yellow text-gray-900 px-6 py-2 text-base font-bold mb-6 shadow-lg shadow-brand-yellow/30">
                Premium Investment
              </Badge>
              <h2 className="font-display text-5xl font-black mb-6">
                An Investment in Their Future, Not Just Childcare
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                TALENTA.KIDS replaces separate tutors, sports coaches, art classes, and traditional daycare 
                with one consolidated, expert-led developmental ecosystem.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  plan: "Full-Time Program",
                  price: "Contact Us",
                  description: "Monday-Friday, 7:30 AM - 6:00 PM",
                  features: ["All 5 development tracks", "Daily nutritious meals", "Weekly progress reports", "Parent portal access", "Priority event access"]
                },
                {
                  plan: "Part-Time Program",
                  price: "Contact Us",
                  description: "Flexible 3-day weekly schedule",
                  features: ["Core development activities", "Lunch included", "Bi-weekly updates", "Parent portal access", "Community events"]
                },
                {
                  plan: "Trial Week",
                  price: "Contact Us",
                  description: "Experience the difference firsthand",
                  features: ["5-day immersion", "Full program access", "Comprehensive assessment", "No commitment required", "Meet the team"]
                }
              ].map((plan, i) => (
                <Card key={i} className={`p-10 ${i === 0 ? 'bg-gradient-to-br from-brand-green/10 to-white dark:from-brand-green/20 dark:to-gray-900 border-4 border-brand-green shadow-2xl shadow-brand-green/20 scale-105' : 'bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800'}`}>
                  {i === 0 && (
                    <Badge className="bg-brand-green text-white px-4 py-1 mb-4 font-bold">
                      Most Popular
                    </Badge>
                  )}
                  <h3 className="font-display text-3xl font-bold mb-2 text-gray-900 dark:text-gray-100">
                    {plan.plan}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">{plan.description}</p>
                  <div className="mb-8">
                    <p className="text-4xl font-black text-brand-green">{plan.price}</p>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0 mt-0.5" />
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className={`w-full ${i === 0 ? 'bg-brand-green hover:bg-brand-green/90' : 'bg-gray-900 hover:bg-gray-800 dark:bg-gray-100 dark:hover:bg-gray-200 dark:text-gray-900'} text-white font-bold py-6 rounded-xl`}>
                    <Link href="/contact">
                      Request Information
                    </Link>
                  </Button>
                </Card>
              ))}
            </div>

            <Card className="p-12 bg-gradient-to-r from-brand-green via-brand-purple to-brand-yellow text-white text-center">
              <Award className="w-20 h-20 mx-auto mb-6" />
              <h3 className="font-display text-4xl font-black mb-4">
                Limited Enrollment Available
              </h3>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-95">
                We maintain low child-to-educator ratios to ensure individual attention. 
                Spots fill quickly—secure your child's place today.
              </p>
              <Button asChild size="lg" className="bg-white text-brand-green hover:bg-gray-100 font-bold text-lg px-12 py-7 rounded-2xl shadow-xl">
                <Link href="/tour">
                  Schedule Your Private Tour <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </Card>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { number: "6:1", label: "Child-to-Educator Ratio", icon: Users },
                { number: "100%", label: "Parent Satisfaction", icon: TrendingUp },
                { number: "5", label: "Development Tracks", icon: Target },
                { number: "0%", label: "Screen Time", icon: Sparkles }
              ].map((stat, i) => (
                <Card key={i} className="p-8 text-center bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 border-2 border-gray-100 dark:border-gray-800 hover:border-brand-green transition-colors">
                  <stat.icon className="w-12 h-12 mx-auto mb-4 text-brand-green" />
                  <p className="text-5xl font-black text-brand-green mb-2">{stat.number}</p>
                  <p className="text-gray-700 dark:text-gray-300 font-semibold">{stat.label}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 bg-gradient-to-br from-brand-green via-brand-purple to-brand-yellow">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-display text-5xl lg:text-6xl font-black mb-8 text-white">
              Ready to Transform Your Child's Daily Experience?
            </h2>
            <p className="text-2xl text-white/95 mb-12 leading-relaxed">
              Don't settle for ordinary daycare. Give your child the comprehensive developmental 
              advantage they deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild size="lg" className="bg-white text-brand-green hover:bg-gray-100 font-bold text-xl px-12 py-8 rounded-2xl shadow-2xl">
                <Link href="/tour">
                  Schedule Your Tour <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-4 border-white text-white hover:bg-white/20 font-bold text-xl px-12 py-8 rounded-2xl">
                <Link href="/contact">
                  Ask Questions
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