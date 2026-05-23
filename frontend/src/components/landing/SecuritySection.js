import { securityPoints } from '../../constants/landingContent.js';
import { SectionHeader } from '../ui/SectionHeader.js';

export function SecuritySection() {
  return `
    <section class="section security-section" id="seguranca">
      <div class="container security-grid">
        ${SectionHeader({
          eyebrow: 'Seguranca e privacidade',
          title: 'Criada para proteger dados financeiros',
          text: 'A landing evita dados reais e apresenta principios de seguranca sem prometer detalhes tecnicos inexistentes.',
        })}
        <div class="security-panel">
          ${securityPoints
            .map(
              (point) => `
                <div class="security-row">
                  <span aria-hidden="true"></span>
                  <p>${point}</p>
                </div>
              `,
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
