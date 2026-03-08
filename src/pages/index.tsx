import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Brain, Heart, Sparkles, Users, ArrowRight, Check, Star } from "lucide-react";

export default function Home() {
  return (
    <>
      <SEO
        title="TALENTA.KIDS - Premium Child Development Center"
        description="Where Intelligent Play Meets Infinite Potential. NTC-inspired cognitive development for children aged 3-12." />
      
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-pink-50 to-amber-50 dark:from-violet-950 dark:via-pink-950 dark:to-amber-950">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(236,72,153,0.1),transparent_50%)]" />
          
          <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 bg-violet-100 dark:bg-violet-900/30 px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                <span className="text-sm font-medium text-violet-900 dark:text-violet-200">Premium Child Development Center</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-r from-violet-900 via-pink-900 to-amber-900 dark:from-violet-100 dark:via-pink-100 dark:to-amber-100 bg-clip-text text-transparent">
                Don't Just Watch Them Grow. Help Them Thrive.
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed" style={{ fontSize: "18px", lineHeight: "1.5" }}>Where Intelligent Play Meets Infinite Potential. NTC-inspired cognitive development, movement, creativity, and emotional growth for children 
aged 3-12.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button size="lg" className="text-lg px-8 py-6 bg-violet-600 hover:bg-violet-700">
                  Schedule Your Private Tour
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  Explore Our Programs
                </Button>
              </div>
              
              <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>NTC-Inspired Methodology</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Ages 3-12</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Expert-Led Programs</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Agitation Section */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                You Want the Best for Your Child
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                But standard daycares just pass the time. Screen time is up, developmental stimulation is down, and you're left wondering: <span className="font-semibold text-gray-900 dark:text-white">"Is my child really growing today?"</span>
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-8 border-2 border-red-100 dark:border-red-900/30 bg-red-50/50 dark:bg-red-950/20">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl">😔</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Wasted Potential</h3>
                <p className="text-gray-600 dark:text-gray-400">Passive supervision means hours of untapped cognitive and creative development every single day.</p>
              </Card>

              <Card className="p-8 border-2 border-red-100 dark:border-red-900/30 bg-red-50/50 dark:bg-red-950/20">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl">📱</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Screen Time Spiral</h3>
                <p className="text-gray-600 dark:text-gray-400">Easy entertainment replaces real play, real movement, and real social connection.</p>
              </Card>

              <Card className="p-8 border-2 border-red-100 dark:border-red-900/30 bg-red-50/50 dark:bg-red-950/20">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl">😰</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Working Parent Guilt</h3>
                <p className="text-gray-600 dark:text-gray-400">You're torn between career and the nagging feeling your child deserves more.</p>
              </Card>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="py-20 bg-gradient-to-br from-violet-900 via-pink-900 to-amber-900 text-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-4xl lg:text-6xl font-bold mb-6">
                Welcome to Intelligent Play
              </h2>
              <p className="text-xl opacity-90 leading-relaxed">
                TALENTA.KIDS is not a daycare. It's a <span className="font-semibold border-b-2 border-amber-400">Premium Child Development Center</span> where every hour is designed to expand your child's cognitive abilities, physical coordination, emotional intelligence, and creative confidence.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <Card className="p-8 bg-white/10 backdrop-blur-sm border-white/20">
                <h3 className="text-2xl font-bold mb-4">The Old Way (Standard Daycare)</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-red-400 text-xl">✗</span>
                    <span className="opacity-80">Basic supervision and time-passing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-400 text-xl">✗</span>
                    <span className="opacity-80">Excessive screen time for convenience</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-400 text-xl">✗</span>
                    <span className="opacity-80">Little cognitive or creative stimulation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-400 text-xl">✗</span>
                    <span className="opacity-80">Minimal parent communication</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-amber-400 via-pink-400 to-violet-400 border-0">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">The TALENTA.KIDS Way</h3>
                <ul className="space-y-3 text-gray-900">
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="font-medium">Structured cognitive development daily</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="font-medium">Zero empty screen time, 100% active play</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="font-medium">NTC-inspired intelligent play methodology</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="font-medium">Weekly progress visibility for parents</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        {/* Program Pillars */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">
                The Complete Developmental Ecosystem
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                When you enroll at TALENTA.KIDS, you're not just getting time coverage. You're securing a holistic growth system.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-violet-200 dark:hover:border-violet-800">
                <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/30 rounded-2xl flex items-center justify-center mb-6">
                  <Brain className="w-8 h-8 text-violet-600 dark:text-violet-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">NTC Cognitive Engine</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Daily logic puzzles and problem-solving that build neural pathways without feeling like schoolwork.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Pattern recognition</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Memory games</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Logical thinking</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-pink-200 dark:hover:border-pink-800">
                <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-2xl flex items-center justify-center mb-6">
                  <Heart className="w-8 h-8 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">Kinetic Growth Sessions</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Movement and motor-skill development that improves coordination, focus, and physical confidence.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Gross motor skills</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Fine motor control</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Balance & coordination</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-amber-200 dark:hover:border-amber-800">
                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center mb-6">
                  <Sparkles className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">Creative Workshops</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Art, speech, and expressive activities that help children articulate thoughts and emotions clearly.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Visual arts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Communication skills</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Self-expression</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-green-200 dark:hover:border-green-800">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">Social Dynamics Lab</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Guided socialization teaching empathy, conflict resolution, and teamwork in a safe space.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Peer relationships</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Emotional intelligence</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Collaboration skills</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        {/* Parent Benefits */}
        <section className="py-20 bg-violet-50 dark:bg-violet-950/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">
                For Parents Who Refuse to Settle
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                TALENTA.KIDS gives you something priceless: <span className="font-semibold text-gray-900 dark:text-white">total peace of mind</span> knowing your child is in an environment that's actually better for their development than staying home.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold mb-3">Eradicate Working-Parent Guilt</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Finally, an environment that's genuinely enriching. Not "good enough"—actually exceptional.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl">
                <div className="text-4xl mb-4">🚫</div>
                <h3 className="text-xl font-bold mb-3">Zero Empty Screen Time</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Replace passive scrolling with active, brain-building discovery and physical movement.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl">
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-xl font-bold mb-3">Measurable Progress</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Never wonder "what did they do today?" See clear improvements in speech, logic, and coordination.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl">
                <div className="text-4xl mb-4">🎓</div>
                <h3 className="text-xl font-bold mb-3">Consolidated Extracurriculars</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Logic tutor, gymnastics coach, and art teacher—all integrated into one seamless daily routine.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl">
                <div className="text-4xl mb-4">💎</div>
                <h3 className="text-xl font-bold mb-3">Premium Environment</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Hyper-safe, expertly guided, and designed with every detail for optimal child development.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-bold mb-3">Transparent Communication</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Regular updates and progress visibility so you're always connected to your child's journey.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Transformation Section */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">
                The Transformation Your Child Deserves
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Watch as your child shifts from passive observer to active explorer, from hesitant to confident, from isolated to socially thriving.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="p-8 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 border-2">
                <h3 className="text-2xl font-bold mb-6 text-gray-500 dark:text-gray-400">Before TALENTA.KIDS</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-xl shrink-0">→</span>
                    <span className="text-gray-600 dark:text-gray-400">Passive, waiting to be entertained</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-xl shrink-0">→</span>
                    <span className="text-gray-600 dark:text-gray-400">Frustrated, can't express emotions clearly</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-xl shrink-0">→</span>
                    <span className="text-gray-600 dark:text-gray-400">Hesitant, lacks self-confidence</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-xl shrink-0">→</span>
                    <span className="text-gray-600 dark:text-gray-400">Isolated, struggles with peer relationships</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-2 border-green-200 dark:border-green-800">
                <h3 className="text-2xl font-bold mb-6 text-green-700 dark:text-green-400">After TALENTA.KIDS</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl shrink-0">✓</span>
                    <span className="font-medium">Inquisitive, actively exploring and solving problems</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl shrink-0">✓</span>
                    <span className="font-medium">Articulate, expressing needs and feelings clearly</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl shrink-0">✓</span>
                    <span className="font-medium">Confident, with unshakeable self-belief</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 text-xl shrink-0">✓</span>
                    <span className="font-medium">Socially thriving, building meaningful friendships</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        {/* Social Proof / Testimonials Placeholder */}
        <section className="py-20 bg-gradient-to-br from-violet-100 via-pink-100 to-amber-100 dark:from-violet-950 dark:via-pink-950 dark:to-amber-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">
                What Parents Are Saying
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) =>
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  )}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "For the first time since returning to work, I don't feel guilty. My daughter comes home excited to tell me what she learned and created. This is the environment I always hoped existed."
                </p>
                <p className="font-semibold">— Sarah M., Parent of 5-year-old</p>
              </Card>

              <Card className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) =>
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  )}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "The progress reports are incredible. I can actually see my son's cognitive development week by week. He went from shy and hesitant to confident and curious in just three months."
                </p>
                <p className="font-semibold">— Michael R., Parent of 7-year-old</p>
              </Card>

              <Card className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) =>
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  )}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "This isn't daycare—it's an investment in my child's future. The NTC approach combined with the caring staff has completely transformed how my twins interact with the world."
                </p>
                <p className="font-semibold">— Jessica L., Parent of 4-year-old twins</p>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-violet-900 via-pink-900 to-amber-900 text-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              Give Your Child the Ultimate Developmental Advantage
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Limited spots available. Schedule your private tour today and see the TALENTA.KIDS difference for yourself.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-6 bg-white text-violet-900 hover:bg-gray-100">
                Schedule Your Private Tour
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-white text-white hover:bg-white/10">
                Apply for Enrollment
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-950 text-gray-400 py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="text-white font-bold text-xl mb-4">TALENTA.KIDS</h3>
                <p className="text-sm">
                  Premium Child Development Center for ages 3-12
                </p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Programs</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/programs" className="hover:text-white transition-colors">Cognitive Development</Link></li>
                  <li><Link href="/programs" className="hover:text-white transition-colors">Movement & Coordination</Link></li>
                  <li><Link href="/programs" className="hover:text-white transition-colors">Creative Workshops</Link></li>
                  <li><Link href="/programs" className="hover:text-white transition-colors">Social Development</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">About</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/about" className="hover:text-white transition-colors">Our Approach</Link></li>
                  <li><Link href="/about" className="hover:text-white transition-colors">The NTC Method</Link></li>
                  <li><Link href="/about" className="hover:text-white transition-colors">Our Team</Link></li>
                  <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Get Started</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/enrollment" className="hover:text-white transition-colors">Enrollment Process</Link></li>
                  <li><Link href="/tour" className="hover:text-white transition-colors">Schedule a Tour</Link></li>
                  <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-sm text-center">
              <p>© {new Date().getFullYear()} TALENTA.KIDS. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>);

}