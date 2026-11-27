import {
  PROJECTS,
  SITE_META,
  SNAPSHOT_DATA,
  SOCIAL_LINKS,
  TECH_STACK,
  getPortfolioCopy,
  normalizeLang,
  resolveText,
} from '../data/portfolio.js';

export const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'about',
  'stack',
  'projects',
  'snapshot',
  'connect',
  'lang en',
  'lang hi',
  'mode svg',
  'mode interactive',
  'open github',
  'open hf',
  'open ig',
  'open kr30',
  'clear',
  'exit',
];

const LINK_ALIASES = {
  ig: 'https://www.instagram.com/vansh.rtx/',
  instagram: 'https://www.instagram.com/vansh.rtx/',
  gh: 'https://github.com/spidertox',
  github: 'https://github.com/spidertox',
  hf: 'https://huggingface.co/Krishnaaslxy',
  huggingface: 'https://huggingface.co/Krishnaaslxy',
  kr30: 'https://huggingface.co/buckets/Krishnaaslxy/KR30-k',
  'kr30-k': 'https://huggingface.co/buckets/Krishnaaslxy/KR30-k',
  site: 'https://spidertox.github.io/Vansh/',
  website: 'https://spidertox.github.io/Vansh/',
};

/**
 * Pure terminal command interpreter for the interactive hacker-terminal modal.
 * Returns { lines: string[], action?: { type: string, payload?: unknown } }.
 */
export function executeTerminalCommand(rawInput, lang = 'en') {
  const safeLang = normalizeLang(lang);
  const copy = getPortfolioCopy(safeLang);
  const trimmed = String(rawInput ?? '').trim();

  if (!trimmed) {
    return { lines: [] };
  }

  const [cmdRaw, ...rest] = trimmed.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();
  const arg = rest.join(' ').toLowerCase();

  switch (cmd) {
    case 'help':
      return {
        lines:
          safeLang === 'hi'
            ? [
                'उपलब्ध कमांड्स:',
                '  whoami            प्रोफ़ाइल सारांश और मिशन देखें',
                '  about             क्षमताएँ और खाली समय की रुचियाँ',
                '  stack             टेक स्टैक सूची देखें',
                '  projects          प्रोजेक्ट्स और लिंक्स देखें',
                '  snapshot          Hugging Face बकेट स्नैपशॉट',
                '  connect           सोशल और संपर्क हैंडल्स',
                '  lang <en|hi>      भाषा बदलें (English / हिन्दी)',
                '  mode <svg|interactive>  कार्ड व्यू मोड बदलें',
                '  open <github|hf|ig|kr30>  बाहरी लिंक खोलें',
                '  clear / exit      स्क्रीन साफ़ करें या टर्मिनल बंद करें',
              ]
            : [
                'Available commands:',
                '  whoami            Show profile identity & mission',
                '  about             Show capabilities & off-the-clock slides',
                '  stack             List technologies in stack',
                '  projects          List projects & jump to section',
                '  snapshot          Show dated Hugging Face snapshot',
                '  connect           Show social handles & jump to section',
                '  lang <en|hi>      Switch language (English / हिन्दी)',
                '  mode <svg|interactive>  Switch presentation mode',
                '  open <github|hf|ig|kr30>  Open external URL',
                '  clear / exit      Clear output or close terminal',
              ],
      };

    case 'whoami':
      return {
        lines: [
          `${SITE_META.name} (${SITE_META.alias}) · ${SITE_META.handle}`,
          `${copy.hero.founderBadge}`,
          copy.hero.tagline,
        ],
        action: { type: 'scroll', payload: 'intro' },
      };

    case 'about':
      return {
        lines: [
          `[${copy.about.buildHeading}]`,
          ...copy.about.builds.map((b) => `  • ${b.title} — ${b.desc}`),
        ],
        action: { type: 'scroll', payload: 'about' },
      };

    case 'stack':
      return {
        lines: [
          `[${copy.stack.sectionTitle}]`,
          `  frontend: ${TECH_STACK.filter((t) => t.category === 'frontend').map((t) => t.name).join(', ')}`,
          `  backend:  ${TECH_STACK.filter((t) => t.category === 'backend').map((t) => t.name).join(', ')}`,
          `  tools:    ${TECH_STACK.filter((t) => t.category === 'tools').map((t) => t.name).join(', ')}`,
        ],
        action: { type: 'scroll', payload: 'stack' },
      };

    case 'projects':
      return {
        lines: PROJECTS.map(
          (p) =>
            `  • ${resolveText(p.name, safeLang)} [${resolveText(p.status, safeLang)}] — ${resolveText(p.summary, safeLang)}`
        ),
        action: { type: 'scroll', payload: 'projects' },
      };

    case 'snapshot':
    case 'id':
      return {
        lines: [
          `${copy.identity.cardOrg} · ${copy.identity.cardRole} (${SITE_META.handle})`,
          `Hugging Face (${SNAPSHOT_DATA.account}) · checked ${SNAPSHOT_DATA.checkedDate}`,
          `  • ${SNAPSHOT_DATA.bucketsCount} ${copy.identity.bucketsLabel}`,
          `  • ${SNAPSHOT_DATA.bucketName}: ${SNAPSHOT_DATA.bucketSize} (${SNAPSHOT_DATA.bucketFiles} files)`,
        ],
        action: { type: 'scroll', payload: 'identity' },
      };

    case 'connect':
      return {
        lines: SOCIAL_LINKS.map(
          (link) => `  • ${resolveText(link.label, safeLang)}: ${link.handle} (${link.url})`
        ),
        action: { type: 'scroll', payload: 'connect' },
      };

    case 'lang':
      if (arg === 'en' || arg === 'hi') {
        return {
          lines: [
            arg === 'hi'
              ? 'भाषा हिन्दी में बदल दी गई है।'
              : 'Language switched to English.',
          ],
          action: { type: 'setLang', payload: arg },
        };
      }
      return {
        lines: ['Usage: lang en | lang hi'],
      };

    case 'mode':
      if (arg === 'svg' || arg === 'interactive') {
        return {
          lines: [`View mode switched to: ${arg}`],
          action: { type: 'setMode', payload: arg },
        };
      }
      return {
        lines: ['Usage: mode interactive | mode svg'],
      };

    case 'open': {
      const targetUrl = LINK_ALIASES[arg];
      if (targetUrl) {
        return {
          lines: [`Opening ${targetUrl} ...`],
          action: { type: 'openUrl', payload: targetUrl },
        };
      }
      return {
        lines: ['Usage: open <github|hf|ig|kr30|website>'],
      };
    }

    case 'clear':
      return { lines: [], action: { type: 'clear' } };

    case 'exit':
    case 'quit':
      return { lines: [], action: { type: 'close' } };

    default:
      return {
        lines: [
          safeLang === 'hi'
            ? `अज्ञात कमांड: "${cmd}". उपलब्ध कमांड्स के लिए "help" लिखें।`
            : `Command not found: "${cmd}". Type "help" for available commands.`,
        ],
      };
  }
}

export function autocompleteCommand(partial) {
  const query = String(partial ?? '').trim().toLowerCase();
  if (!query) return '';
  const match = AVAILABLE_COMMANDS.find((cmd) => cmd.startsWith(query));
  return match ?? partial;
}
