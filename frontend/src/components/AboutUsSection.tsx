import { useAboutUsSection, useMissionVisionCoreValues } from '../hooks/useQueries';
import { ArrowLeft, User, Target, Layers, Globe, Eye, Heart, Info } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface AboutUsSectionProps {
  onBackToHome: () => void;
}

export function AboutUsSection({ onBackToHome }: AboutUsSectionProps) {
  const { data: aboutUs, isLoading: isLoadingAbout } = useAboutUsSection();
  const { data: missionVisionCoreValues, isLoading: isLoadingMission } = useMissionVisionCoreValues();

  const isLoading = isLoadingAbout || isLoadingMission;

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
                <Info className="w-4 h-4 text-gold" />
                <span className="text-sm font-medium text-gold">About KSBC</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold">
                <span className="bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
                  About Us
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl">
                Discover the vision, mission, and architecture behind KSBC's revolutionary gold
                tokenization platform.
              </p>
            </div>
          </div>

          {/* Founder's Story */}
          <div className="mb-16">
            <Card className="bg-gradient-to-br from-black/80 to-black/60 border-gold/30 overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <User className="w-8 h-8 text-gold" />
                  <h2 className="text-3xl font-bold text-gold">Founder's Story</h2>
                </div>
                
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  {/* Founder Photo - Larger size (400x400) */}
                  <div className="flex-shrink-0 mx-auto md:mx-0">
                    <img
                      src="/assets/generated/william-hardrick-founder.dim_400x400.jpg"
                      alt="William Hardrick, Founder"
                      className="w-full max-w-[400px] h-auto object-cover rounded-lg border-2 border-gold/40 shadow-[0_0_20px_rgba(255,215,0,0.2)]"
                    />
                  </div>
                  
                  {/* Founder Story Text */}
                  <div className="flex-1">
                    <p className="text-foreground leading-relaxed text-lg">
                      {aboutUs?.founderStory}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mission & Philosophy */}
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
                  <Heart className="w-8 h-8 text-gold" />
                  <CardTitle className="text-2xl text-gold">"No Scam Zone" Philosophy</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed">{aboutUs?.philosophy}</p>
              </CardContent>
            </Card>
          </div>

          {/* Tri-Level Architecture */}
          <div className="mb-16">
            <Card className="bg-gradient-to-br from-black/80 to-black/60 border-gold/30">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Layers className="w-8 h-8 text-gold" />
                  <CardTitle className="text-3xl text-gold">Tri-Level Architecture</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-8">
                <p className="text-foreground leading-relaxed text-lg">
                  {aboutUs?.triLevelArchitecture}
                </p>

                <div className="relative">
                  <img
                    src="/assets/generated/tri-level-architecture.dim_800x600.png"
                    alt="Tri-Level Architecture"
                    className="w-full h-auto rounded-lg border-2 border-gold/40 shadow-[0_0_30px_rgba(255,215,0,0.2)]"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-6 rounded-lg bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/30">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mb-4">
                      <span className="text-gold font-bold text-xl">1</span>
                    </div>
                    <h3 className="text-xl font-bold text-gold mb-2">Physical Layer</h3>
                    <p className="text-foreground text-sm leading-relaxed">
                      Gold acquisition, verification, and secure vault storage with full insurance
                      coverage and third-party audits.
                    </p>
                  </div>

                  <div className="p-6 rounded-lg bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/30">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mb-4">
                      <span className="text-gold font-bold text-xl">2</span>
                    </div>
                    <h3 className="text-xl font-bold text-gold mb-2">Intelligence Layer</h3>
                    <p className="text-foreground text-sm leading-relaxed">
                      KYC compliance, verification systems, and smart contract logic ensuring
                      regulatory compliance and security.
                    </p>
                  </div>

                  <div className="p-6 rounded-lg bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/30">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mb-4">
                      <span className="text-gold font-bold text-xl">3</span>
                    </div>
                    <h3 className="text-xl font-bold text-gold mb-2">Ledger Layer</h3>
                    <p className="text-foreground text-sm leading-relaxed">
                      XRPL integration, token minting, and blockchain transparency with immutable
                      record keeping.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Gold Tokenization Ecosystem */}
          <div className="mb-16">
            <Card className="bg-gradient-to-br from-black/80 to-black/60 border-gold/30">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Globe className="w-8 h-8 text-gold" />
                  <CardTitle className="text-3xl text-gold">Gold Tokenization Ecosystem</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-foreground leading-relaxed text-lg">
                  {aboutUs?.goldTokenizationEcosystem}
                </p>

                <div className="relative">
                  <img
                    src="/assets/generated/tokenization-ecosystem.dim_1000x600.png"
                    alt="Tokenization Ecosystem"
                    className="w-full h-auto rounded-lg border-2 border-gold/40 shadow-[0_0_30px_rgba(255,215,0,0.2)]"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-lg bg-gold/5 border border-gold/20">
                    <h4 className="font-semibold text-gold mb-2 text-lg">Transparency Focus</h4>
                    <p className="text-foreground text-sm leading-relaxed">
                      Real-time verification, public audit reports, and blockchain-recorded proof of
                      all tokenized assets.
                    </p>
                  </div>
                  <div className="p-6 rounded-lg bg-gold/5 border border-gold/20">
                    <h4 className="font-semibold text-gold mb-2 text-lg">User Trust</h4>
                    <p className="text-foreground text-sm leading-relaxed">
                      KYC compliance, insurance coverage, and vetted partnerships ensure the highest
                      level of security and trust.
                    </p>
                  </div>
                  <div className="p-6 rounded-lg bg-gold/5 border border-gold/20">
                    <h4 className="font-semibold text-gold mb-2 text-lg">
                      Physical-Digital Integration
                    </h4>
                    <p className="text-foreground text-sm leading-relaxed">
                      Seamless connection between physical gold assets and digital blockchain tokens
                      with API-based verification.
                    </p>
                  </div>
                  <div className="p-6 rounded-lg bg-gold/5 border border-gold/20">
                    <h4 className="font-semibold text-gold mb-2 text-lg">Future Vision</h4>
                    <p className="text-foreground text-sm leading-relaxed">
                      Leading the gold tokenization industry with innovative solutions and setting
                      new standards for digital finance.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Vision Statement */}
          <div className="mb-16">
            <Card className="bg-gradient-to-br from-gold/10 to-gold/5 border-gold/40 hover:border-gold/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,215,0,0.3)]">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Eye className="w-8 h-8 text-gold" />
                  <CardTitle className="text-3xl text-gold">Our Vision</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed text-lg">{missionVisionCoreValues?.vision}</p>
              </CardContent>
            </Card>
          </div>

          {/* Mission Values Infographic */}
          <div className="mb-16">
            <div className="relative">
              <img
                src="/assets/generated/mission-values-infographic.dim_800x600.png"
                alt="Mission and Values"
                className="w-full h-auto rounded-lg border-2 border-gold/40 shadow-[0_0_30px_rgba(255,215,0,0.2)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
