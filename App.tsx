import React from 'react';
import {
  curtailmentGuide,
  solarGovernance,
  sections,
} from './constants';
import { Section } from './components/Section';
import { Header } from './components/Header';
import { WhatIsCurtailment } from './components/WhatIsCurtailment';
import { GlossaryTable } from './components/GlossaryTable';
import { CurtailmentTypes } from './components/CurtailmentTypes';
import { GlobalSurplus } from './components/GlobalSurplus';
import { CurtailmentByContinent } from './components/CurtailmentByContinent';
import { CountryDeepDives } from './components/CountryDeepDives';
import { Interconnection } from './components/Interconnection';
import { CriticalQuestions } from './components/CriticalQuestions';
import { Solutions } from './components/Solutions';
import { ExecutiveSummary } from './components/ExecutiveSummary';
import { Conclusion } from './components/Conclusion';
import { GovernanceTimeline } from './components/GovernanceTimeline';
import { Stakeholders } from './components/Stakeholders';
import { Nuisances } from './components/Nuisances';
import { Strategy } from './components/Strategy';
import { Scenarios } from './components/Scenarios';
import { BrazilOpportunities } from './components/BrazilOpportunities';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-300 font-sans leading-relaxed scroll-smooth">
      <Navbar sections={sections} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {/* Part 1: Curtailment Guide */}
        <Header title={curtailmentGuide.title} subtitle={curtailmentGuide.subtitle} />

        <Section id={curtailmentGuide.whatIs.id} title={curtailmentGuide.whatIs.title}>
          <WhatIsCurtailment content={curtailmentGuide.whatIs.content} analogy={curtailmentGuide.whatIs.analogy} />
        </Section>

        <Section id={curtailmentGuide.glossary.id} title={curtailmentGuide.glossary.title}>
          <GlossaryTable data={curtailmentGuide.glossary.data} />
        </Section>

        <Section id={curtailmentGuide.types.id} title={curtailmentGuide.types.title}>
          <CurtailmentTypes types={curtailmentGuide.types.data} />
        </Section>

        <Section id={curtailmentGuide.surplus.id} title={curtailmentGuide.surplus.title}>
          <GlobalSurplus content={curtailmentGuide.surplus.content} />
        </Section>

        <Section id={curtailmentGuide.curtailmentByContinent.id} title={curtailmentGuide.curtailmentByContinent.title}>
          <CurtailmentByContinent data={curtailmentGuide.curtailmentByContinent} />
        </Section>
        
        <Section id={curtailmentGuide.countryDeepDives.id} title={curtailmentGuide.countryDeepDives.title}>
          <CountryDeepDives countries={curtailmentGuide.countryDeepDives.data} />
        </Section>

        <Section id={curtailmentGuide.interconnection.id} title={curtailmentGuide.interconnection.title}>
          <Interconnection content={curtailmentGuide.interconnection.content} />
        </Section>
        
        <Section id={curtailmentGuide.questions.id} title={curtailmentGuide.questions.title}>
          <CriticalQuestions questions={curtailmentGuide.questions.data} />
        </Section>

        <Section id={curtailmentGuide.solutions.id} title={curtailmentGuide.solutions.title}>
          <Solutions solutions={curtailmentGuide.solutions.data} />
        </Section>

        <Section id={curtailmentGuide.summary.id} title={curtailmentGuide.summary.title}>
          <ExecutiveSummary summary={curtailmentGuide.summary.data} />
        </Section>

        <Conclusion content={curtailmentGuide.conclusion} />

        <div className="my-16 sm:my-24 border-t-2 border-slate-700"></div>

        {/* Part 2: Solar Governance */}
        <Header title={solarGovernance.title} subtitle={solarGovernance.subtitle} />

        <Section id={solarGovernance.timeline.id} title={solarGovernance.timeline.title}>
            <GovernanceTimeline timeline={solarGovernance.timeline.data} />
        </Section>

        <Section id={solarGovernance.stakeholders.id} title={solarGovernance.stakeholders.title}>
            <Stakeholders stakeholders={solarGovernance.stakeholders.data} />
        </Section>
        
        <Section id={solarGovernance.nuisances.id} title={solarGovernance.nuisances.title}>
            <Nuisances nuisances={solarGovernance.nuisances.data} />
        </Section>

        <Section id={solarGovernance.strategy.id} title={solarGovernance.strategy.title}>
            <Strategy strategy={solarGovernance.strategy.data} />
        </Section>

        <Section id={solarGovernance.scenarios.id} title={solarGovernance.scenarios.title}>
            <Scenarios scenarios={solarGovernance.scenarios.data} />
        </Section>

        <Section id={solarGovernance.brazil.id} title={solarGovernance.brazil.title}>
            <BrazilOpportunities opportunities={solarGovernance.brazil.data} />
        </Section>
        
        <Conclusion content={solarGovernance.conclusion} />

      </main>
      <Footer />
    </div>
  );
};

export default App;