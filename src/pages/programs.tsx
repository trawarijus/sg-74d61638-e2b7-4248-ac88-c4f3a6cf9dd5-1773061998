import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Brain, Heart, Sparkles, Users, ArrowRight, Check, Zap, Target, Palette, MessageCircle } from "lucide-react";

export default function Programs() {
  return (
    <>
      <SEO
        title="Our Programs - TALENTA.KIDS"
        description="Explore our NTC-inspired developmental programs designed to nurture cognitive growth, creativity, movement, and social intelligence in children aged 3-12."
      />

      <Navigation />

      <div className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-pink-50 to-amber-50 dark:from-violet-950 dark:via-pink-950 dark:to-amber-950 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-violet-900 via-pink-900 to-amber-900 dark:from-violet-100 dark:via-pink-100 dark:to-amber-100 bg-clip-text text-transparent">
                The Complete Developmental Ecosystem
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                Our programs aren't separate activities—they're an integrated system designed to awaken every dimension of your child's potential.
              </p>
            </div>
          </div>
        </section>

        {/* Main Programs */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* NTC Cognitive Engine */}
              <Card className="p-10 border-2 border-violet-200 dark:border-violet-800 hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 bg-violet-100 dark:bg-violet-900/30 rounded-2xl flex items-center justify-center mb-6">
                  <Brain className="w-10 h-10 text-violet-600 dark:text-violet-400" />
                </div>
                <h2 className="text-3xl font-bold mb-4">NTC Cognitive Engine</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                  Build neural pathways through intelligent play. Logic puzzles, pattern recognition, and problem-solving exercises that feel like games—but build genius-level thinking skills.
                </p>
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Pattern Recognition Mastery</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Daily exercises that train the brain to spot connections and sequences</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Memory Enhancement Games</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Fun challenges that expand working memory and recall capacity</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Logical Thinking Frameworks</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Age-appropriate reasoning challenges that develop critical thinking</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Associative Intelligence Building</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Connect concepts across domains to accelerate learning speed</p>
                    </div>
                  </div>
                </div>
                <div className="bg-violet-50 dark:bg-violet-950/20 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-violet-900 dark:text-violet-100">Age-Adapted Tracks:</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">Ages 3-5: Foundational patterns • Ages 6-8: Complex sequences • Ages 9-12: Advanced logic systems</p>
                </div>
              </Card>

              {/* Kinetic Growth Sessions */}
              <Card className="p-10 border-2 border-pink-200 dark:border-pink-800 hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 bg-pink-100 dark:bg-pink-900/30 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="w-10 h-10 text-pink-600 dark:text-pink-400" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Kinetic Growth Sessions</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                  Movement isn't just exercise—it's brain development. Structured physical activities that enhance coordination, focus, spatial awareness, and body confidence.
                </p>
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Gross Motor Development</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Running, jumping, climbing activities that build strength and control</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Fine Motor Precision</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Hand-eye coordination and dexterity exercises for writing and tool use</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Balance & Coordination Training</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Proprioception exercises that improve body awareness and control</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Focus Through Movement</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Physical activities proven to enhance concentration and cognitive function</p>
                    </div>
                  </div>
                </div>
                <div className="bg-pink-50 dark:bg-pink-950/20 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-pink-900 dark:text-pink-100">Daily Integration:</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">Multiple movement sessions throughout the day, not just scheduled "gym time"</p>
                </div>
              </Card>

              {/* Creative Workshops */}
              <Card className="p-10 border-2 border-amber-200 dark:border-amber-800 hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center mb-6">
                  <Palette className="w-10 h-10 text-amber-600 dark:text-amber-400" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Creative Workshops</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                  Art, music, and expressive activities that develop emotional intelligence, self-expression, and creative confidence. Every child is an artist—we just help them discover their medium.
                </p>
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Visual Arts Exploration</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Painting, drawing, sculpting with diverse materials and techniques</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Speech & Communication</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Storytelling, presentations, and verbal expression exercises</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Musical Intelligence</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Rhythm, melody, and movement that enhance pattern recognition</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Emotional Expression</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Learn to articulate feelings and experiences through creative media</p>
                    </div>
                  </div>
                </div>
                <div className="bg-amber-50 dark:bg-amber-950/20 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-amber-900 dark:text-amber-100">Project-Based Learning:</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">Weekly themed projects children can take home and proudly share with family</p>
                </div>
              </Card>

              {/* Social Dynamics Lab */}
              <Card className="p-10 border-2 border-green-200 dark:border-green-800 hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mb-6">
                  <Users className="w-10 h-10 text-green-600 dark:text-green-400" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Social Dynamics Lab</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                  Socialization isn't left to chance. Guided peer interactions that teach empathy, conflict resolution, collaboration, and emotional regulation in a safe, structured environment.
                </p>
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Peer Relationship Building</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Structured activities that foster genuine friendships and trust</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Emotional Intelligence Training</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Recognize, name, and appropriately express emotions</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Conflict Resolution Skills</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Age-appropriate strategies for disagreements and misunderstandings</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Team Collaboration Projects</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Group challenges that require cooperation and shared problem-solving</p>
                    </div>
                  </div>
                </div>
                <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-green-900 dark:text-green-100">Safe Practice Environment:</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">Expert guidance ensures every social interaction is a learning opportunity</p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Daily Schedule Overview */}
        <section className="py-20 bg-gradient-to-br from-violet-50 via-pink-50 to-amber-50 dark:from-violet-950 dark:via-pink-950 dark:to-amber-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">A Day at TALENTA.KIDS</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Every hour is intentionally designed to stimulate growth across all developmental domains.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              <Card className="p-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/30 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-violet-600 dark:text-violet-400">8:00</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Welcome & Morning Cognitive Warm-Up</h3>
                    <p className="text-gray-600 dark:text-gray-400">Gentle brain activation through puzzles and pattern games</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-pink-600 dark:text-pink-400">9:00</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Kinetic Growth Session</h3>
                    <p className="text-gray-600 dark:text-gray-400">Structured movement activities for coordination and focus</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-amber-600 dark:text-amber-400">10:30</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">NTC Cognitive Deep Dive</h3>
                    <p className="text-gray-600 dark:text-gray-400">Age-appropriate logic challenges and problem-solving exercises</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-green-600 dark:text-green-400">12:00</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Lunch & Social Connection Time</h3>
                    <p className="text-gray-600 dark:text-gray-400">Guided mealtime conversations and peer bonding</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/30 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-violet-600 dark:text-violet-400">13:00</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Creative Workshop</h3>
                    <p className="text-gray-600 dark:text-gray-400">Art, music, or expressive activities</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-pink-600 dark:text-pink-400">14:30</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Social Dynamics Lab</h3>
                    <p className="text-gray-600 dark:text-gray-400">Collaborative projects and guided peer interactions</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-amber-600 dark:text-amber-400">16:00</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Reflection & Cool-Down</h3>
                    <p className="text-gray-600 dark:text-gray-400">Discuss the day's discoveries and prepare for pickup</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-violet-900 via-pink-900 to-amber-900 text-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Ready to Give Your Child This Advantage?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Schedule a private tour and see our programs in action.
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