import type { AstroIntegration } from 'astro';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP_URL, LEGAL_ABSOLUTE, SEO } from '../src/consts';
import {
  brand,
  capabilities,
  close,
  cta,
  dayRhythm,
  footer,
  hero,
  pause,
  product,
  spineBeats,
} from '../src/data/copy';
import { screenshots } from '../src/data/screenshots';

function text(value: string): string {
  return value.replace(/\u00A0/g, ' ');
}

function buildLandingMarkdown(): string {
  const body = [
    `# ${brand.name} — ${brand.h1Extra}`,
    '',
    text(brand.tagline),
    '',
    `[${cta.label}](${APP_URL})`,
    '',
    hero.nextStep,
    '',
    ...hero.reassurances.map((item) => `- ${item}`),
    '',
    '## Una pausa para tu postura',
    '',
    ...spineBeats.flatMap((beat) => [`### ${text(beat.headline)}`, '', text(beat.support), '']),
    `## ${text(dayRhythm.headline)}`,
    '',
    text(dayRhythm.support),
    '',
    ...dayRhythm.momentLabels.flatMap((moment) => {
      const scenes = dayRhythm.scenes.filter((scene) => scene.moment === moment.id);
      return [
        `### ${moment.label}`,
        '',
        ...scenes.flatMap((scene) => [`#### ${text(scene.title)}`, '', text(scene.support), '']),
      ];
    }),
    text(dayRhythm.bridge),
    '',
    `## ${text(product.headline)}`,
    '',
    ...screenshots.flatMap((shot) => [`### ${shot.label}`, '', text(shot.caption), '']),
    `[${cta.label}](${APP_URL})`,
    '',
    `## ${text(pause.headline)}`,
    '',
    text(pause.support),
    '',
    `### ${pause.stepsHeadline}`,
    '',
    ...pause.steps.map(
      (step, index) => `${index + 1}. **${text(step.title)}** — ${text(step.support)}`,
    ),
    '',
    `## ${text(capabilities.headline)}`,
    '',
    text(capabilities.support),
    '',
    ...capabilities.tags.map((tag) => `- ${tag}`),
    '',
    text(capabilities.weave),
    '',
    `## ${text(close.headline)}`,
    '',
    `[${cta.label}](${APP_URL})`,
    '',
    '## Enlaces',
    '',
    `- App: ${APP_URL}`,
    `- ${footer.privacy}: ${LEGAL_ABSOLUTE.privacy}`,
    `- ${footer.terms}: ${LEGAL_ABSOLUTE.terms}`,
    `- ${footer.faq}: ${LEGAL_ABSOLUTE.faq}`,
    '',
  ].join('\n');

  const tokens = Math.max(1, Math.ceil(body.length / 4));

  return [
    '---',
    `title: ${JSON.stringify(SEO.title)}`,
    `description: ${JSON.stringify(SEO.description)}`,
    `image: ${JSON.stringify(`https://verteae.com${SEO.image}`)}`,
    `markdown_tokens: ${tokens}`,
    '---',
    '',
    body,
  ].join('\n');
}

export default function markdownNegotiation(): AstroIntegration {
  return {
    name: 'markdown-negotiation',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const markdown = buildLandingMarkdown();
        await writeFile(join(outDir, 'index.md'), markdown, 'utf8');
        logger.info('Generated index.md for Accept: text/markdown negotiation');
      },
    },
  };
}
