import { ArrowLeft, CheckCircle2, Download, Code, Mail, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { useWhitePagesRoadmapSection } from '../hooks/useQueries';
import { useState } from 'react';

interface WhitePagesRoadmapSectionProps {
  onBackToHome: () => void;
}

export function WhitePagesRoadmapSection({ onBackToHome }: WhitePagesRoadmapSectionProps) {
  const { data: whitePagesData, isLoading } = useWhitePagesRoadmapSection();
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center text-gold">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 bg-gradient-to-b from-black via-black/95 to-black">
      <div className="container mx-auto max-w-6xl">
        {/* Back Button */}
        <Button
          onClick={onBackToHome}
          variant="ghost"
          className="mb-8 text-gold hover:text-gold-light hover:bg-gold/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
            White Pages & Roadmap
          </h1>
          <p className="text-xl text-foreground max-w-3xl mx-auto">
            Comprehensive documentation, technical architecture, and strategic roadmap for KSBC's gold tokenization platform.
          </p>
        </div>

        {/* How KSBC Works */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gold mb-8">How KSBC Works</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {whitePagesData?.howKsbcWorks.map((step, index) => (
              <Card key={index} className="bg-black/40 border-gold/20 hover:border-gold/40 transition-all">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-gold">{index + 1}</span>
                    </div>
                    <div>
                      <CardTitle className="text-foreground text-lg">{step.split(' - ')[0]}</CardTitle>
                      <CardDescription className="text-foreground/80 mt-2">
                        {step.split(' - ')[1]}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="my-12 bg-gold/20" />

        {/* Redemption, Borrow/Lend, Buy Gold */}
        <section className="mb-16">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-black/40 border-gold/20 hover:border-gold/40 transition-all">
              <CardHeader>
                <CardTitle className="text-gold">Redemption Process</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground">{whitePagesData?.redemptionProcess}</p>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-gold/20 hover:border-gold/40 transition-all">
              <CardHeader>
                <CardTitle className="text-gold">Borrow/Lend Model</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground">{whitePagesData?.borrowLendModel}</p>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-gold/20 hover:border-gold/40 transition-all">
              <CardHeader>
                <CardTitle className="text-gold">Buy Gold Feature</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground">{whitePagesData?.buyGoldFeature}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-12 bg-gold/20" />

        {/* Whitepaper Overview */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gold mb-8">Whitepaper Overview</h2>
          <Accordion type="multiple" className="space-y-4">
            {whitePagesData?.whitepaperOverview.map((item, index) => {
              const [title, description] = item.split(': ');
              return (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-black/40 border border-gold/20 rounded-lg px-6"
                >
                  <AccordionTrigger className="text-gold hover:text-gold-light text-left">
                    {title}
                  </AccordionTrigger>
                  <AccordionContent className="text-foreground pt-4">
                    {description}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </section>

        <Separator className="my-12 bg-gold/20" />

        {/* Roadmap Timeline */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gold mb-8">Roadmap (Multi-Year Timeline)</h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gold/30 hidden md:block" />

            <div className="space-y-8">
              {whitePagesData?.roadmapTimeline.map((phase, index) => {
                const [phaseTitle, details] = phase.split(' - ');
                return (
                  <div key={index} className="relative pl-0 md:pl-20">
                    {/* Timeline Dot */}
                    <div className="absolute left-6 top-6 w-5 h-5 rounded-full bg-gold border-4 border-black hidden md:block" />

                    <Card className="bg-black/40 border-gold/20 hover:border-gold/40 transition-all">
                      <CardHeader>
                        <CardTitle className="text-gold flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5" />
                          {phaseTitle}
                        </CardTitle>
                        <CardDescription className="text-foreground/80 text-base mt-2">
                          {details}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <Separator className="my-12 bg-gold/20" />

        {/* Financial Projections */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gold mb-8">Financial Projections</h2>
          <Card className="bg-black/40 border-gold/20">
            <CardHeader>
              <CardTitle className="text-gold">Revenue & Growth Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground mb-6">{whitePagesData?.financialProjections}</p>
              <div className="aspect-video w-full bg-black/60 rounded-lg border border-gold/20 flex items-center justify-center">
                <img
                  src="/assets/generated/financial-projections-chart.dim_800x500.png"
                  alt="Financial Projections Chart"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator className="my-12 bg-gold/20" />

        {/* Tokenomics */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gold mb-8">Tokenomics</h2>
          <Card className="bg-gradient-to-br from-gold/5 to-gold/10 border-gold/30">
            <CardHeader>
              <CardTitle className="text-gold text-2xl">Coming Soon</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground text-lg">{whitePagesData?.tokenomics}</p>
            </CardContent>
          </Card>
        </section>

        <Separator className="my-12 bg-gold/20" />

        {/* Architecture Overview */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gold mb-8">Architecture Overview</h2>
          <Card className="bg-black/40 border-gold/20">
            <CardHeader>
              <CardTitle className="text-gold">Tri-Level System Architecture</CardTitle>
              <CardDescription className="text-foreground/80">
                {whitePagesData?.architectureOverview}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <img
                  src="/assets/generated/tri-level-architecture.dim_800x600.png"
                  alt="Tri-Level Architecture Diagram"
                  className="w-full rounded-lg border border-gold/20"
                />
              </div>
              <Button className="bg-gold text-black hover:bg-gold-light">
                <Download className="w-4 h-4 mr-2" />
                Download Architecture PDF
              </Button>
            </CardContent>
          </Card>
        </section>

        <Separator className="my-12 bg-gold/20" />

        {/* Developer Portal */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gold mb-8">Developer Portal</h2>
          <Card className="bg-black/40 border-gold/20">
            <CardHeader>
              <CardTitle className="text-gold flex items-center gap-2">
                <Code className="w-5 h-5" />
                Technical Resources
              </CardTitle>
              <CardDescription className="text-foreground/80">
                {whitePagesData?.developerPortal}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-black/60 rounded-lg border border-gold/20">
                  <h4 className="text-gold font-semibold mb-2">API Documentation</h4>
                  <p className="text-foreground/70 text-sm">Comprehensive API reference and integration guides</p>
                </div>
                <div className="p-4 bg-black/60 rounded-lg border border-gold/20">
                  <h4 className="text-gold font-semibold mb-2">XRPL Integration</h4>
                  <p className="text-foreground/70 text-sm">XRP Ledger integration guides and best practices</p>
                </div>
                <div className="p-4 bg-black/60 rounded-lg border border-gold/20">
                  <h4 className="text-gold font-semibold mb-2">GitHub Repository</h4>
                  <p className="text-foreground/70 text-sm">Open source code samples and reference implementations</p>
                </div>
                <div className="p-4 bg-black/60 rounded-lg border border-gold/20">
                  <h4 className="text-gold font-semibold mb-2">Developer Support</h4>
                  <p className="text-foreground/70 text-sm">Technical support and onboarding assistance</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator className="my-12 bg-gold/20" />

        {/* Contact & Partnerships */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gold mb-8">Contact / Partnerships</h2>
          <Card className="bg-gradient-to-br from-gold/5 to-gold/10 border-gold/30">
            <CardHeader>
              <CardTitle className="text-gold">Get in Touch</CardTitle>
              <CardDescription className="text-foreground/80">
                {whitePagesData?.contactPartnerships}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                <Button
                  className="bg-gold text-black hover:bg-gold-light"
                  onClick={() => window.location.href = 'mailto:lifefrequency.taoai@gmail.com'}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  lifefrequency.taoai@gmail.com
                </Button>
                <p className="text-foreground/70">
                  For partnership inquiries, business development, and strategic alliances
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
