import { useMissionVisionCoreValues, useOurStory } from '../hooks/useQueries';
import { ArrowLeft, Target, Eye, CheckCircle, BookHeart, User, Lightbulb } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface OurStorySectionProps {
  onBackToHome: () => void;
}

export function OurStorySection({ onBackToHome }: OurStorySectionProps) {
  const { data: missionVisionCoreValues, isLoading: isLoadingMission } = useMissionVisionCoreValues();
  const { data: ourStory, isLoading: isLoadingStory } = useOurStory();

  const isLoading = isLoadingMission || isLoadingStory;

  if (isLoading) {
    return (
      <section className="relative min-h-screen pt-32 pb-24 bg-gradient-to-b from-background via-black/50 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-8 animate-pulse">
            <div className="h-12 bg-gold/10 rounded w-1/3" />
            <div className="h-6 bg-gold/10 rounded w-2/3" />
            <div className="grid md:grid-cols-2 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-64 bg-gold/10 rounded" />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen pt-32 pb-24 bg-gradient-to-b from-background via-black/50 to-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, #FFD700 1px, transparent 1px), linear-gradient(to bottom, #FFD700 1px, transparent 1px)',
            backgroundSize: '4rem 4rem',
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12 space-y-6">
            <Button
              variant="ghost"
              onClick={onBackToHome}
              className="text-gold hover:text-gold-light hover:bg-gold/10 mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 backdrop-blur-sm">
                <BookHeart className="w-4 h-4 text-gold" />
                <span className="text-sm font-medium text-gold">Mission, Vision & Our Story</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold">
                <span className="bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
                  Mission / Vision / Core Values
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl">
                Discover the principles, values, and journey that drive KSBC's commitment to
                transparent, integrity-driven gold tokenization.
              </p>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="bg-gradient-to-br from-black/80 to-black/60 border-gold/30 hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,215,0,0.2)]">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Target className="w-8 h-8 text-gold" />
                  <CardTitle className="text-2xl text-gold">Our Mission</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed">{missionVisionCoreValues?.mission}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-black/80 to-black/60 border-gold/30 hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,215,0,0.2)]">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Eye className="w-8 h-8 text-gold" />
                  <CardTitle className="text-2xl text-gold">Our Vision</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed">{missionVisionCoreValues?.vision}</p>
              </CardContent>
            </Card>
          </div>

          {/* Core Values */}
          <div className="mb-16">
            <Card className="bg-gradient-to-br from-black/80 to-black/60 border-gold/30">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle className="w-8 h-8 text-gold" />
                  <CardTitle className="text-3xl text-gold">Core Values</CardTitle>
                </div>
                <p className="text-muted-foreground mt-2">
                  The principles that guide every decision and action at KSBC
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {missionVisionCoreValues?.coreValues.map((value, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-6 rounded-lg bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/30 hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,215,0,0.15)]"
                    >
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                        <span className="text-gold font-bold text-lg">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-foreground font-medium leading-relaxed">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Supporting Visuals */}
                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <div className="relative">
                    <img
                      src="/assets/generated/mission-values-infographic.dim_800x600.png"
                      alt="Mission and Values Infographic"
                      className="w-full h-auto rounded-lg border-2 border-gold/40 shadow-[0_0_30px_rgba(255,215,0,0.2)]"
                    />
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="relative">
                      <img
                        src="/assets/generated/kyc-badge-gold.dim_150x150.png"
                        alt="KYC Verified Badge"
                        className="w-48 h-48 object-contain animate-pulse-glow"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gold/20 to-transparent rounded-full blur-xl" />
                    </div>
                  </div>
                </div>

                {/* Trust Indicators */}
                <div className="flex flex-wrap gap-3 mt-6">
                  <Badge variant="outline" className="border-gold/40 text-gold px-4 py-2 text-sm">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Transparency First
                  </Badge>
                  <Badge variant="outline" className="border-gold/40 text-gold px-4 py-2 text-sm">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    No Scam Zone
                  </Badge>
                  <Badge variant="outline" className="border-gold/40 text-gold px-4 py-2 text-sm">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Integrity Driven
                  </Badge>
                  <Badge variant="outline" className="border-gold/40 text-gold px-4 py-2 text-sm">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Client Stewardship
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Our Story */}
          <div className="mb-16">
            <Card className="bg-gradient-to-br from-gold/10 to-gold/5 border-gold/40 overflow-hidden">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Lightbulb className="w-8 h-8 text-gold" />
                  <CardTitle className="text-3xl text-gold">{ourStory?.title}</CardTitle>
                </div>
                <p className="text-muted-foreground mt-2">
                  The journey from blockchain challenges to transparent tokenization
                </p>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Story Narrative */}
                <div className="prose prose-invert prose-gold max-w-none">
                  <p className="text-foreground leading-relaxed text-lg whitespace-pre-line">
                    {ourStory?.narrative}
                  </p>
                </div>

                {/* Visual Elements */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-t from-gold/30 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <img
                      src="/assets/generated/william-hardrick-founder.dim_400x400.jpg"
                      alt="William Hardrick, Founder"
                      className="w-full h-auto rounded-lg border-2 border-gold/40 shadow-[0_0_30px_rgba(255,215,0,0.2)] transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div className="mt-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <User className="w-5 h-5 text-gold" />
                        <p className="text-gold font-semibold">William Hardrick</p>
                      </div>
                      <p className="text-muted-foreground text-sm">Founder & Visionary</p>
                    </div>
                  </div>

                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-t from-gold/30 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <img
                      src="/assets/generated/tri-level-architecture.dim_800x600.png"
                      alt="Tri-Level Architecture"
                      className="w-full h-auto rounded-lg border-2 border-gold/40 shadow-[0_0_30px_rgba(255,215,0,0.2)] transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div className="mt-4 text-center">
                      <p className="text-gold font-semibold">Tri-Level Architecture</p>
                      <p className="text-muted-foreground text-sm">
                        Physical, Intelligence & Ledger Layers
                      </p>
                    </div>
                  </div>
                </div>

                {/* Key Principles */}
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className="p-6 rounded-lg bg-gradient-to-br from-black/80 to-black/60 border border-gold/30">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mb-4">
                      <CheckCircle className="w-6 h-6 text-gold" />
                    </div>
                    <h4 className="text-lg font-bold text-gold mb-2">Truth & Transparency</h4>
                    <p className="text-foreground text-sm leading-relaxed">
                      Founded on principles of truth and spiritual insight, ensuring complete
                      transparency in all operations.
                    </p>
                  </div>

                  <div className="p-6 rounded-lg bg-gradient-to-br from-black/80 to-black/60 border border-gold/30">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mb-4">
                      <Target className="w-6 h-6 text-gold" />
                    </div>
                    <h4 className="text-lg font-bold text-gold mb-2">Integrity-Driven</h4>
                    <p className="text-foreground text-sm leading-relaxed">
                      Every decision guided by the "No Scam Zone" philosophy and commitment to
                      ethical business practices.
                    </p>
                  </div>

                  <div className="p-6 rounded-lg bg-gradient-to-br from-black/80 to-black/60 border border-gold/30">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mb-4">
                      <Lightbulb className="w-6 h-6 text-gold" />
                    </div>
                    <h4 className="text-lg font-bold text-gold mb-2">Innovation & Evolution</h4>
                    <p className="text-foreground text-sm leading-relaxed">
                      From early blockchain experimentation to leading platform for gold-backed
                      digital assets.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <Card className="bg-gradient-to-br from-gold/20 to-gold/10 border-gold/50">
              <CardContent className="py-12">
                <h3 className="text-3xl font-bold text-gold mb-4">Join Our Journey</h3>
                <p className="text-foreground text-lg mb-6 max-w-2xl mx-auto">
                  Be part of the future of transparent, integrity-driven gold tokenization. Together,
                  we're building a new standard for digital finance.
                </p>
                <Button
                  size="lg"
                  onClick={onBackToHome}
                  className="bg-gold text-black hover:bg-gold-light font-semibold px-8 py-6 text-lg"
                >
                  Explore Our Platform
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
