import { benefits } from '../../constants/landingContent.js';
import { InfoCard } from '../ui/InfoCard.js';
import { SectionHeader } from '../ui/SectionHeader.js';

export function BenefitsSection() {
  return `
    <section class="section" id="beneficios">
      <div class="container">
        ${SectionHeader({
          eyebrow: 'Beneficios',
          title: 'Organizacao financeira sem complexidade',
          text: 'Uma experiencia objetiva para acompanhar o que entra, o que sai e o que precisa de atencao.',
        })}
        <div class="card-grid three-columns">
          ${benefits.map((item) => InfoCard(item)).join('')}
        </div>
      </div>
    </section>
  `;
}
