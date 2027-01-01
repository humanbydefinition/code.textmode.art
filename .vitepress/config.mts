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
    {
      icon: {
        svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.625 1.499c-2.32 0-4.354 1.203-5.625 3.03c-1.271-1.827-3.305-3.03-5.625-3.03C3.129 1.499 0 4.253 0 8.249c0 4.275 3.068 7.847 5.828 10.227a33 33 0 0 0 5.616 3.876l.028.017l.008.003l-.001.003c.163.085.342.126.521.125c.179.001.358-.041.521-.125l-.001-.003l.008-.003l.028-.017a33 33 0 0 0 5.616-3.876C20.932 16.096 24 12.524 24 8.249c0-3.996-3.129-6.75-6.375-6.75m-.919 15.275a31 31 0 0 1-4.703 3.316l-.004-.002l-.004.002a31 31 0 0 1-4.703-3.316c-2.677-2.307-5.047-5.298-5.047-8.523c0-2.754 2.121-4.5 4.125-4.5c2.06 0 3.914 1.479 4.544 3.684c.143.495.596.797 1.086.796c.49.001.943-.302 1.085-.796c.63-2.205 2.484-3.684 4.544-3.684c2.004 0 4.125 1.746 4.125 4.5c0 3.225-2.37 6.216-5.048 8.523"/></svg>',
      },
      link: 'https://github.com/sponsors/humanbydefinition',
      ariaLabel: 'GitHub Sponsors',
    },
    {
      icon: {
        svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.351 2.715c-2.7 0-4.986.025-6.83.26C2.078 3.285 0 5.154 0 8.61c0 3.506.182 6.13 1.585 8.493c1.584 2.701 4.233 4.182 7.662 4.182h.83c4.209 0 6.494-2.234 7.637-4a9.5 9.5 0 0 0 1.091-2.338C21.792 14.688 24 12.22 24 9.208v-.415c0-3.247-2.13-5.507-5.792-5.87c-1.558-.156-2.65-.208-6.857-.208m0 1.947c4.208 0 5.09.052 6.571.182c2.624.311 4.13 1.584 4.13 4v.39c0 2.156-1.792 3.844-3.87 3.844h-.935l-.156.649c-.208 1.013-.597 1.818-1.039 2.546c-.909 1.428-2.545 3.064-5.922 3.064h-.805c-2.571 0-4.831-.883-6.078-3.195c-1.09-2-1.298-4.155-1.298-7.506c0-2.181.857-3.402 3.012-3.714c1.533-.233 3.559-.26 6.39-.26m6.547 2.287c-.416 0-.65.234-.65.546v2.935c0 .311.234.545.65.545c1.324 0 2.051-.754 2.051-2s-.727-2.026-2.052-2.026m-10.39.182c-1.818 0-3.013 1.48-3.013 3.142c0 1.533.858 2.857 1.949 3.897c.727.701 1.87 1.429 2.649 1.896a1.47 1.47 0 0 0 1.507 0c.78-.467 1.922-1.195 2.623-1.896c1.117-1.039 1.974-2.364 1.974-3.897c0-1.662-1.247-3.142-3.039-3.142c-1.065 0-1.792.545-2.338 1.298c-.493-.753-1.246-1.298-2.312-1.298"/></svg>',
      },
      link: 'https://ko-fi.com/humanbydefinition',
      ariaLabel: 'Ko-fi',
    },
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
