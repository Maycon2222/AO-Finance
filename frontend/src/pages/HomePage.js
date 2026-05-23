import { Header } from '../components/layout/Header.js';
import { Footer } from '../components/layout/Footer.js';
import { Hero } from '../components/landing/Hero.js';
import { BenefitsSection } from '../components/landing/BenefitsSection.js';
import { FeaturesSection } from '../components/landing/FeaturesSection.js';
import { ResourcesSection } from '../components/landing/ResourcesSection.js';
import { SecuritySection } from '../components/landing/SecuritySection.js';
import { PricingCtaSection } from '../components/landing/PricingCtaSection.js';

export function HomePage() {
  return `
    ${Header()}
    <main>
      ${Hero()}
      ${BenefitsSection()}
      ${FeaturesSection()}
      ${ResourcesSection()}
      ${SecuritySection()}
      ${PricingCtaSection()}
    </main>
    ${Footer()}
  `;
}
