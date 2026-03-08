import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Target, Users, Award, Brain, Sparkles, ArrowRight, Shield } from "lucide-react";
import Link from "next/link";

export default function About() {
  return (
    <>
      <SEO
        title="About Us - TALENTA.KIDS"
        description="Learn about TALENTA.KIDS, our mission to revolutionize child development through NTC-inspired intelligent play, and the team dedicated to your child's growth."
      />

      <Navigation />

      <div className="min-h-screen bg-white dark:bg-gray-950">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-gradient-to-br from-brand-green/5 via-white to-brand-purple/5 dark:from-brand-green/10 dark:via-gray-950 dark:to-brand-purple/10">
          <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-brand-yellow/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-10 w-[600px] h-[600px] bg-brand-purple/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
            <div className="max-w-4xl">
              <Badge className="bg-brand-green text-white px-6 py-2 text-base font-bold mb-6 shadow-lg shadow-brand-green/30">
                Our Story
              </Badge>
              
              <h1 className="font-display text-6xl lg:text-7xl font-black mb-8 leading-[1.05]">
                We're Not Building a{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-brand-green via-brand-purple to-brand-yellow bg-clip-text text-transparent">
                    Daycare
                  </span>
                  <span className="absolute -bottom-3 left-0 w-full h-4 bg-brand-yellow/40 rounded-full blur-md" />
                </span>
                . We're Building Future Leaders.
              </h1>
              
              <p className="text-2xl text-gray-700 dark:text-gray-300 leading-relaxed mb-10">
                TALENTA.KIDS was born from a simple question: What if we stopped treating children's 
                time as something to "fill" and started treating it as an opportunity to unlock genius?
              </p>

              <Button asChild size="lg" className="bg-brand-green hover:bg-brand-green/90 text-white font-bold text-lg px-10 py-7 rounded-2xl shadow-xl shadow-brand-green/30">
                <Link href="/tour">
                  Experience the Difference <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-24 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <Badge className="bg-brand-purple text-white px-4 py-2 mb-4">Our Mission</Badge>
                <h2 className="font-display text-5xl font-black mb-6 leading-tight">
                  To Give Every Child the Ultimate{" "}
                  <span className="text-brand-purple">Developmental Advantage</span>
                </h2>
                <div className="space-y-4 text-lg text-gray-700 dark:text-gray-300">
                  <p>
                    We believe every child has extraordinary potential waiting to be discovered. 
                    Our mission is to create an environment where that potential doesn't just emerge—it explodes.
                  </p>
                  <p>
                    Through the proven NTC-inspired methodology, we've built a system that transforms 
                    "playtime" into "brain-building time" without the child ever realizing they're learning.
                  </p>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">
                    Because when development is joyful, it becomes unstoppable.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <Card className="p-8 bg-gradient-to-br from-brand-green/10 to-white dark:from-brand-green/20 dark:to-gray-900 border-2 border-brand-green/30 hover:border-brand-green transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-brand-green flex items-center justify-center shrink-0">
                      <Brain className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">Cognitive Excellence</h3>
                      <p className="text-gray-700 dark:text-gray-300">
                        We don't teach facts. We build thinking systems that last a lifetime.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-8 bg-gradient-to-br from-brand-purple/10 to-white dark:from-brand-purple/20 dark:to-gray-900 border-2 border-brand-purple/30 hover:border-brand-purple transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-brand-purple flex items-center justify-center shrink-0">
                      <Heart className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">Emotional Intelligence</h3>
                      <p className="text-gray-700 dark:text-gray-300">
                        Confidence, resilience, and self-awareness are as important as IQ.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-8 bg-gradient-to-br from-brand-yellow/10 to-white dark:from-brand-yellow/20 dark:to-gray-900 border-2 border-brand-yellow/30 hover:border-brand-yellow transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-brand-yellow flex items-center justify-center shrink-0">
                      <Sparkles className="w-7 h-7 text-gray-900" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">Joyful Discovery</h3>
                      <p className="text-gray-700 dark:text-gray-300">
                        Learning happens best when children are excited, curious, and having fun.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-gradient-to-br from-brand-purple/5 via-white to-brand-green/5 dark:from-brand-purple/10 dark:via-gray-950 dark:to-brand-green/10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <Badge className="bg-brand-yellow text-gray-900 px-6 py-2 text-base font-bold mb-6">
                Our Values
              </Badge>
              <h2 className="font-display text-5xl font-black mb-6">
                What Drives Everything We Do
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Shield,
                  color: "green",
                  title: "Child-First Always",
                  desc: "Every decision is filtered through one question: Is this best for the child?"
                },
                {
                  icon: Target,
                  color: "purple",
                  title: "Results-Driven",
                  desc: "We measure success in developmental milestones, not just happy faces."
                },
                {
                  icon: Users,
                  color: "yellow",
                  title: "Transparency",
                  desc: "Parents deserve to see and understand their child's daily progress."
                },
                {
                  icon: Award,
                  color: "green",
                  title: "Excellence",
                  desc: "Premium isn't about price—it's about never settling for 'good enough.'"
                }
              ].map((value, i) => (
                <Card key={i} className="p-8 text-center bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 hover:border-brand-green hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className={`w-16 h-16 rounded-2xl bg-brand-${value.color}/10 flex items-center justify-center mx-auto mb-6`}>
                    <value.icon className={`w-8 h-8 text-brand-${value.color}`} />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-3 text-gray-900 dark:text-gray-100">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {value.desc}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <Badge className="bg-brand-green text-white px-6 py-2 text-base font-bold mb-6">
                Our Team
              </Badge>
              <h2 className="font-display text-5xl font-black mb-6">
                Meet the Experts Behind the Magic
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                Our team combines child development expertise, educational psychology, 
                and genuine passion for unlocking every child's potential.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-10">
              {[
                {
                  name: "Dr. Sarah Mitchell",
                  role: "Founder & Educational Director",
                  bio: "20+ years in child psychology and NTC methodology implementation.",
                  color: "green"
                },
                {
                  name: "Marcus Johnson",
                  role: "Head of Cognitive Development",
                  bio: "Former elementary school principal with expertise in discovery-based learning.",
                  color: "purple"
                },
                {
                  name: "Elena Rodriguez",
                  role: "Creative & Movement Lead",
                  bio: "Professional dancer and certified child development specialist.",
                  color: "yellow"
                }
              ].map((member, i) => (
                <Card key={i} className="p-8 text-center bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 hover:border-brand-purple hover:shadow-2xl transition-all duration-300">
                  <div className={`w-24 h-24 rounded-full bg-gradient-to-br from-brand-${member.color} to-brand-${member.color}/60 mx-auto mb-6`} />
                  <h3 className="font-display text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">
                    {member.name}
                  </h3>
                  <p className={`text-brand-${member.color} font-semibold mb-4`}>
                    {member.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {member.bio}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-r from-brand-green via-brand-purple to-brand-yellow relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
          
          <div className="relative max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-display text-5xl lg:text-6xl font-black mb-8 text-white">
              Join the TALENTA.KIDS Family
            </h2>
            <p className="text-2xl text-white/95 mb-12 leading-relaxed">
              See why parents choose us as their partner in raising confident, 
              capable, and joyful children.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild size="lg" className="bg-white text-brand-green hover:bg-gray-100 font-bold text-xl px-12 py-8 rounded-2xl shadow-2xl">
                <Link href="/tour">
                  Schedule Your Tour <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-4 border-white text-white hover:bg-white/20 font-bold text-xl px-12 py-8 rounded-2xl">
                <Link href="/contact">
                  Contact Us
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