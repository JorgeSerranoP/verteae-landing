import { APP_URL, LEGAL, SEO } from '@/consts';
import { brand } from '@/data/copy';
import { prefersReducedMotion } from '@/scripts/motion';

type JsonSchemaObject = {
  type: 'object';
  properties?: Record<string, unknown>;
  required?: string[];
  additionalProperties?: boolean;
};

type WebMcpTool = {
  name: string;
  description: string;
  inputSchema: JsonSchemaObject;
  execute: (input: Record<string, unknown>) => unknown | Promise<unknown>;
  annotations?: {
    readOnlyHint?: boolean;
    untrustedContentHint?: boolean;
  };
};

type ModelContextLike = {
  registerTool?: (tool: WebMcpTool, options?: { signal?: AbortSignal }) => void | Promise<void>;
  provideContext?: (context: { tools: WebMcpTool[] }) => void | Promise<void>;
};

const CHAPTERS = [
  { id: 'hero', elementId: 'inicio', label: 'Hero and brand introduction' },
  { id: 'spine', elementId: 'spine', label: 'Spine narrative beats' },
  { id: 'day', elementId: 'dia', label: 'Day rhythm moments' },
  { id: 'product', elementId: 'producto', label: 'Product screenshots and CTA' },
  { id: 'pause', elementId: 'pausa', label: 'Pause chapter' },
  { id: 'capabilities', elementId: 'capacidades', label: 'Capabilities' },
  { id: 'close', elementId: 'cerrar', label: 'Closing CTA' },
] as const;

type ChapterId = (typeof CHAPTERS)[number]['id'];

function isChapterId(value: unknown): value is ChapterId {
  return typeof value === 'string' && CHAPTERS.some((chapter) => chapter.id === value);
}

function textResult(text: string) {
  return { content: [{ type: 'text' as const, text }] };
}

function createTools(): WebMcpTool[] {
  return [
    {
      name: 'get_site_overview',
      description:
        'Returns a short overview of Verteae: what the product is, landing language, and canonical URLs for the marketing site and app.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute() {
        return textResult(
          JSON.stringify(
            {
              name: SEO.siteName,
              tagline: brand.tagline,
              description: SEO.description,
              locale: SEO.locale,
              landing: 'https://verteae.com/',
              app: APP_URL,
              primaryCta: 'Open the Verteae web app in the browser (no required download).',
              notes: [
                'This origin is a static marketing landing with no public HTTP API.',
                'UI copy on the landing is Spanish (es-ES).',
              ],
            },
            null,
            2,
          ),
        );
      },
    },
    {
      name: 'list_chapters',
      description:
        'Lists the landing page chapters an agent can scroll to with navigate_to_chapter.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute() {
        return textResult(
          JSON.stringify(
            CHAPTERS.map(({ id, label, elementId }) => ({ id, label, elementId })),
            null,
            2,
          ),
        );
      },
    },
    {
      name: 'navigate_to_chapter',
      description:
        'Scrolls the Verteae landing to a chapter section. Use list_chapters to see valid chapter ids.',
      inputSchema: {
        type: 'object',
        properties: {
          chapter: {
            type: 'string',
            enum: CHAPTERS.map((chapter) => chapter.id),
            description: 'Chapter id to bring into view.',
          },
        },
        required: ['chapter'],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: false },
      execute({ chapter }) {
        if (!isChapterId(chapter)) {
          return textResult(
            `Unknown chapter. Valid ids: ${CHAPTERS.map((item) => item.id).join(', ')}`,
          );
        }

        const target = CHAPTERS.find((item) => item.id === chapter);
        const element = target
          ? (document.getElementById(target.elementId) ??
            document.querySelector(`[data-chapter="${chapter}"]`))
          : null;

        if (!(element instanceof HTMLElement)) {
          return textResult(`Chapter "${chapter}" was not found on this page.`);
        }

        element.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });

        return textResult(`Scrolled to chapter "${chapter}" (${target?.label ?? chapter}).`);
      },
    },
    {
      name: 'open_app',
      description:
        'Opens the Verteae web app (https://app.verteae.com), the primary call to action on this landing.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      annotations: { readOnlyHint: false },
      execute() {
        window.location.assign(APP_URL);
        return textResult(`Navigating to ${APP_URL}`);
      },
    },
    {
      name: 'get_discovery_links',
      description:
        'Returns canonical discovery and legal URLs for Verteae (llms.txt, sitemap, agent index, privacy, terms, FAQ).',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute() {
        return textResult(
          JSON.stringify(
            {
              llmsTxt: 'https://verteae.com/llms.txt',
              sitemap: 'https://verteae.com/sitemap-index.xml',
              apiCatalog: 'https://verteae.com/.well-known/api-catalog',
              agentIndex: 'https://verteae.com/.well-known/agent-index.json',
              agentSkills: 'https://verteae.com/.well-known/agent-skills/index.json',
              authMd: 'https://verteae.com/auth.md',
              privacy: LEGAL.privacy,
              terms: LEGAL.terms,
              faq: LEGAL.faq,
            },
            null,
            2,
          ),
        );
      },
    },
  ];
}

async function registerTools(
  modelContext: ModelContextLike,
  tools: WebMcpTool[],
  signal: AbortSignal,
) {
  if (typeof modelContext.registerTool === 'function') {
    for (const tool of tools) {
      await modelContext.registerTool(tool, { signal });
    }
    return true;
  }

  // Older draft API still referenced by some agent-readiness scanners.
  if (typeof modelContext.provideContext === 'function') {
    await modelContext.provideContext({ tools });
    return true;
  }

  return false;
}

export async function initWebMcp() {
  const tools = createTools();
  const controller = new AbortController();

  window.addEventListener('pagehide', () => controller.abort(), { once: true });

  try {
    const documentContext = (document as Document & { modelContext?: ModelContextLike })
      .modelContext;
    if (documentContext && (await registerTools(documentContext, tools, controller.signal))) {
      return;
    }

    // Match the common navigator.modelContext.registerTool / provideContext detection surface.
    if ('modelContext' in navigator && navigator.modelContext) {
      const navigatorContext = navigator.modelContext as ModelContextLike;
      await registerTools(navigatorContext, tools, controller.signal);
    }
  } catch {
    // Unsupported or rejected registration must not break the landing.
  }
}
