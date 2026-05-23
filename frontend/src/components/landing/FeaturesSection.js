import { features } from '../../constants/landingContent.js';
import { SectionHeader } from '../ui/SectionHeader.js';

export function FeaturesSection() {
  return `
    <section class="section section-muted" id="funcionalidades">
      <div class="container feature-layout">
        ${SectionHeader({
          eyebrow: 'Funcionalidades',
          title: 'Ferramentas para acompanhar rotina e crescimento',
          text: 'Tudo pensado para leitura rapida, acompanhamento recorrente e planejamento com menos ruído.',
        })}
        <div class="feature-list">
          ${features
            .map(
              (feature) => `
                <article class="feature-item">
                  <span aria-hidden="true">${feature.index}</span>
                  <div>
                    <h3>${feature.title}</h3>
                    <p>${feature.text}</p>
                  </div>
                </article>
              `,
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
