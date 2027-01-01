/// <reference path="./shims.d.ts" />
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitepress'
import container from 'markdown-it-container'
import { renderSandbox } from 'vitepress-plugin-sandpack'
import { MermaidMarkdown, MermaidPlugin } from 'vitepress-plugin-mermaid'
import { head, nav, sidebar, transformHead } from './configs/index.mts'

const LIVE_SANDBOX_CONTAINER_PATTERN = /:{3,}\s*textmode-(?:api-)?sandbox\b[^\n]*\n[\s\S]*?\n:{3,}/g
const LIVE_SANDBOX_COMPONENT_PATTERN = /<Textmode(?:Api|Live)?Sandbox\b[^>]*\/>/g
const RUNNABLE_API_FENCE_PATTERN = /```(?:javascript|js|typescript|ts)[^\n]*\n[\s\S]*?\n```/g

function renderSearchContent(src: string, env: any, md: any) {
  const isApiPage = env.relativePath?.startsWith('api/')
  const sourceWithoutLiveSandboxes = src
    .replace(LIVE_SANDBOX_CONTAINER_PATTERN, '')
    .replace(LIVE_SANDBOX_COMPONENT_PATTERN, '')
  const searchableSource = isApiPage
    ? sourceWithoutLiveSandboxes.replace(RUNNABLE_API_FENCE_PATTERN, '')
    : sourceWithoutLiveSandboxes
  const html = md.render(searchableSource, env)

  return env.frontmatter?.search === false ? '' : html
}

const themeConfig = {
  logo: '/svg/doc_logo.svg',

  lastUpdated: {
    text: 'Last updated'
  },

  editLink: {
    pattern: 'https://github.com/humanbydefinition/code.textmode.art/edit/main/:path',
    text: 'Edit this page on GitHub'
  },

  nav,

  search: {
    provider: 'local' as const,
    options: {
      _render: renderSearchContent,
    },
  },

  outline: {
    level: [2, 3] as [number, number],
  },

  sidebar,

  footer: {
    copyright: 'Copyright © 2025-2027 <a href="https://textmode.art" target="_blank">textmode.art</a>. Built with <a href="https://vitepress.dev" target="_blank">VitePress</a>. Created by <a href="https://github.com/humanbydefinition" target="_blank">humanbydefinition</a>.',
    message: '<a href="https://legal.textmode.art/projects/code.textmode.art/en/imprint" target="_blank" rel="noreferrer noopener">Imprint</a> | <a href="https://legal.textmode.art/projects/code.textmode.art/en/privacy" target="_blank" rel="noreferrer noopener">Data Protection Policy</a> | <button type="button" class="textmode-privacy-settings-trigger" data-analytics-consent-open>Privacy Settings</button>'
  },

  socialLinks: [
    { icon: 'github', link: 'https://github.com/humanbydefinition/textmode.js', ariaLabel: 'GitHub' },
    { icon: 'discord', link: 'https://discord.gg/sjrw8QXNks', ariaLabel: 'Discord' },
  ],
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'en-US',
  appearance: 'force-dark',
  lastUpdated: true,
  srcExclude: [
    'docs/examples/**',
    'blog/**',
    'scripts/**',
    'README.md',
    'LICENSE.md',
    'CONTRIBUTING.md',
    'CODE_OF_CONDUCT.md',
    'SECURITY.md',
    '.vitepress/data/TESTIMONIALS_README.md',
  ],
  title: "textmode.js",
  description: "textmode.js is a lightweight creative coding library for creating real-time ASCII art on the web.",
  head,
  cleanUrls: true,
  sitemap: {
    hostname: 'https://code.textmode.art'
  },
  transformHead,
  transformHtml: (html, _id, { pageData }) => pageData.frontmatter.layout === 'home'
    ? html.replace(/(<div[^>]*id="VPContent")/, '$1 role="main"') : html,

  vite: {
    // Retain the plugin's configuration module; the theme loads its renderer lazily.
    plugins: [{ ...MermaidPlugin(), transform: undefined }],
    resolve: {
      alias: [
        {
          find: /^.*\/VPNavBarExtra\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/components/NavBarExtra/NavBarExtra.vue', import.meta.url)
          ),
        },
        { find: 'dayjs/plugin/advancedFormat.js', replacement: 'dayjs/esm/plugin/advancedFormat' },
        { find: 'dayjs/plugin/customParseFormat.js', replacement: 'dayjs/esm/plugin/customParseFormat' },
        { find: 'dayjs/plugin/isoWeek.js', replacement: 'dayjs/esm/plugin/isoWeek' },
        { find: 'cytoscape/dist/cytoscape.umd.js', replacement: 'cytoscape/dist/cytoscape.esm.js' },
      ],
    },
    optimizeDeps: {
      // Mermaid is only reached through a lazily-loaded component, so Vite's
      // dependency scanner misses it. Pre-bundle it (and its CommonJS
      // dependencies such as fastdom) to keep CJS interop working in dev.
      include: ['mermaid', 'fastdom'],
    },
  },

  markdown: {
    config(md) {
      // Keep the plugin's Markdown syntax without its eager browser runtime.
      MermaidMarkdown(md, {})
      md
        .use(container, 'textmode-sandbox', {
          render(tokens: any[], idx: number) {
            const sandboxHtml = renderSandbox(tokens, idx, 'textmode-sandbox');
            if (tokens[idx].nesting === 1) {
              return `<ClientOnly>${sandboxHtml}`;
            }

            return `${sandboxHtml}</ClientOnly>`;
          },
        })
        .use(container, 'textmode-api-sandbox', {
          render(tokens: any[], idx: number) {
            const sandboxHtml = renderSandbox(tokens, idx, 'textmode-api-sandbox');
            if (tokens[idx].nesting === 1) {
              return `<ClientOnly>${sandboxHtml}`;
            }

            return `${sandboxHtml}</ClientOnly>`;
          },
        });
    },
  },

  themeConfig,
})
