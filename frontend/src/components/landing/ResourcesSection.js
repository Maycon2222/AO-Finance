import { resources } from '../../constants/landingContent.js';
import { InfoCard } from '../ui/InfoCard.js';
import { SectionHeader } from '../ui/SectionHeader.js';

export function ResourcesSection() {
  return `
    <section class="section">
      <div class="container">
        ${SectionHeader({
          eyebrow: 'Recursos financeiros',
          title: 'Cards para decisoes do dia a dia',
          text: 'Indicadores ficticios organizados por finalidade, sem expor dados reais ou informacoes sensiveis.',
        })}
        <div class="card-grid resources-grid">
          ${resources.map((item) => InfoCard({ ...item, tone: 'accent' })).join('')}
        </div>
      </div>
    </section>
  `;
}
