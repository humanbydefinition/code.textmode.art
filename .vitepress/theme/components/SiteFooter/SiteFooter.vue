<template>
  <footer class="site-footer">
    <div class="site-footer__top">
      <div class="site-footer__brand">
        <div class="site-footer__brand-head">
          <a class="site-footer__brand-link" href="/" aria-label="textmode.js home">
            <img
              class="site-footer__brand-mark"
              src="/svg/doc_logo.svg"
              alt=""
              width="24"
              height="24"
              loading="lazy"
              decoding="async"
            />
            <span class="site-footer__wordmark">textmode.js</span>
          </a>
          <p class="site-footer__tagline">Real-time ASCII art for the web.</p>
        </div>
        <div class="site-footer__socials">
          <a
            class="site-footer__social"
            :href="GITHUB_URL"
            target="_blank"
            rel="noreferrer noopener"
            title="GitHub"
            aria-label="textmode.js on GitHub (opens in a new tab)"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
              />
            </svg>
          </a>
          <a
            class="site-footer__social"
            :href="DISCORD_URL"
            target="_blank"
            rel="noreferrer noopener"
            title="Discord"
            aria-label="textmode.js on Discord (opens in a new tab)"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M20.317 4.37a19.8 19.8 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.3 18.3 0 0 0-5.487 0a13 13 0 0 0-.617-1.25a.08.08 0 0 0-.079-.037A19.7 19.7 0 0 0 3.677 4.37a.1.1 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.08.08 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.08.08 0 0 0 .084-.028a14 14 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13 13 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10 10 0 0 0 .372-.292a.07.07 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.07.07 0 0 1 .078.01q.181.149.373.292a.077.077 0 0 1-.006.127a12.3 12.3 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.08.08 0 0 0 .084.028a19.8 19.8 0 0 0 6.002-3.03a.08.08 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.03M8.02 15.33c-1.182 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418m7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418"
              />
            </svg>
          </a>
          <span class="site-footer__social-divider" aria-hidden="true"></span>
          <a
            class="site-footer__social site-footer__social--sponsors"
            :href="GITHUB_SPONSORS_URL"
            target="_blank"
            rel="noreferrer noopener"
            title="GitHub Sponsors"
            aria-label="GitHub Sponsors (opens in a new tab)"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M17.625 1.499c-2.32 0-4.354 1.203-5.625 3.03c-1.271-1.827-3.305-3.03-5.625-3.03C3.129 1.499 0 4.253 0 8.249c0 4.275 3.068 7.847 5.828 10.227a33 33 0 0 0 5.616 3.876l.028.017l.008.003l-.001.003c.163.085.342.126.521.125c.179.001.358-.041.521-.125l-.001-.003l.008-.003l.028-.017a33 33 0 0 0 5.616-3.876C20.932 16.096 24 12.524 24 8.249c0-3.996-3.129-6.75-6.375-6.75m-.919 15.275a31 31 0 0 1-4.703 3.316l-.004-.002l-.004.002a31 31 0 0 1-4.703-3.316c-2.677-2.307-5.047-5.298-5.047-8.523c0-2.754 2.121-4.5 4.125-4.5c2.06 0 3.914 1.479 4.544 3.684c.143.495.596.797 1.086.796c.49.001.943-.302 1.085-.796c.63-2.205 2.484-3.684 4.544-3.684c2.004 0 4.125 1.746 4.125 4.5c0 3.225-2.37 6.216-5.048 8.523"
              />
            </svg>
          </a>
          <a
            class="site-footer__social site-footer__social--kofi"
            :href="KOFI_URL"
            target="_blank"
            rel="noreferrer noopener"
            title="Ko-fi"
            aria-label="Ko-fi (opens in a new tab)"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M11.351 2.715c-2.7 0-4.986.025-6.83.26C2.078 3.285 0 5.154 0 8.61c0 3.506.182 6.13 1.585 8.493c1.584 2.701 4.233 4.182 7.662 4.182h.83c4.209 0 6.494-2.234 7.637-4a9.5 9.5 0 0 0 1.091-2.338C21.792 14.688 24 12.22 24 9.208v-.415c0-3.247-2.13-5.507-5.792-5.87c-1.558-.156-2.65-.208-6.857-.208m0 1.947c4.208 0 5.09.052 6.571.182c2.624.311 4.13 1.584 4.13 4v.39c0 2.156-1.792 3.844-3.87 3.844h-.935l-.156.649c-.208 1.013-.597 1.818-1.039 2.546c-.909 1.428-2.545 3.064-5.922 3.064h-.805c-2.571 0-4.831-.883-6.078-3.195c-1.09-2-1.298-4.155-1.298-7.506c0-2.181.857-3.402 3.012-3.714c1.533-.233 3.559-.26 6.39-.26m6.547 2.287c-.416 0-.65.234-.65.546v2.935c0 .311.234.545.65.545c1.324 0 2.051-.754 2.051-2s-.727-2.026-2.052-2.026m-10.39.182c-1.818 0-3.013 1.48-3.013 3.142c0 1.533.858 2.857 1.949 3.897c.727.701 1.87 1.429 2.649 1.896a1.47 1.47 0 0 0 1.507 0c.78-.467 1.922-1.195 2.623-1.896c1.117-1.039 1.974-2.364 1.974-3.897c0-1.662-1.247-3.142-3.039-3.142c-1.065 0-1.792.545-2.338 1.298c-.493-.753-1.246-1.298-2.312-1.298"
              />
            </svg>
          </a>
        </div>
      </div>

      <nav class="site-footer__nav" aria-label="Footer">
        <div v-for="column in columns" :key="column.title" class="site-footer__column">
          <h2 class="site-footer__heading">{{ column.title }}</h2>
          <ul class="site-footer__list">
            <li v-for="link in column.links" :key="link.label">
              <a
                class="site-footer__link"
                :href="link.href"
                :target="link.external ? '_blank' : undefined"
                :rel="link.external ? 'noreferrer noopener' : undefined"
              >
                <span>{{ link.label }}</span>
                <svg
                  v-if="link.external"
                  class="site-footer__external"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 5h5v5M11 5l-5 5"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span v-if="link.external" class="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </div>

    <div v-if="footer?.copyright || footer?.message" class="site-footer__bottom">
      <p v-if="footer?.copyright" class="site-footer__copyright" v-html="footer.copyright"></p>
      <p v-if="footer?.message" class="site-footer__legal" v-html="footer.message"></p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

defineOptions({ name: 'SiteFooter' })

const { theme } = useData()
const footer = computed(() => theme.value.footer)

const GITHUB_URL = 'https://github.com/humanbydefinition/textmode.js'
const DISCORD_URL = 'https://discord.gg/sjrw8QXNks'
const GITHUB_SPONSORS_URL = 'https://github.com/sponsors/humanbydefinition'
const KOFI_URL = 'https://ko-fi.com/humanbydefinition'

interface FooterLink {
  label: string
  href: string
  external?: boolean
}

interface FooterColumn {
  title: string
  links: FooterLink[]
}

const columns: FooterColumn[] = [
  {
    title: 'Library',
    links: [
      { label: 'Documentation', href: '/docs/' },
      { label: 'Examples', href: '/docs/examples' },
      { label: 'API Reference', href: '/api/' },
      { label: 'Gallery', href: '/gallery' }
    ]
  },
  {
    title: 'TEXTMODE PROJECTS',
    links: [
      { label: 'Code Editor', href: 'https://editor.textmode.art', external: true },
      { label: 'Browser Extension', href: 'https://extension.textmode.art', external: true },
      { label: 'Textmode Art Explorer', href: 'https://explore.textmode.art', external: true },
      { label: 'Media Converter', href: 'https://export.textmode.art', external: true },
      { label: 'Textmode Editor', href: 'https://create.textmode.art', external: true },
      { label: 'Automata Playground', href: 'https://automata.textmode.art', external: true }
    ]
  },
  {
    title: 'Community',
    links: [
      { label: 'GitHub', href: GITHUB_URL, external: true },
      { label: 'Discord', href: DISCORD_URL, external: true },
      { label: 'Discussions', href: `${GITHUB_URL}/discussions`, external: true },
      { label: 'Issues', href: `${GITHUB_URL}/issues`, external: true },
      { label: 'Contributors', href: '/docs/contributors' }
    ]
  }
]
</script>

<style scoped>
.site-footer {
  container-type: inline-size;
  padding-top: 1.5rem;
  border-top: 1px solid var(--vp-c-divider);
}

.site-footer__top {
  display: grid;
  gap: 2rem;
}

.site-footer__brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

.site-footer__brand-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
}

.site-footer__brand-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.site-footer__brand-mark {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.site-footer__wordmark {
  font-family: var(--textmode-font);
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.site-footer__tagline {
  margin: 0;
  font-family: var(--textmode-font);
  font-size: 0.75rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.site-footer__socials {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  flex-shrink: 0;
}

.site-footer__social-divider {
  width: 1px;
  height: 18px;
  margin: 0 0.125rem;
  background: var(--vp-c-divider);
  flex-shrink: 0;
}

.site-footer__social {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.site-footer__social:hover {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}

.site-footer__social--sponsors:hover {
  color: #db61a2;
  border-color: #db61a2;
}

.site-footer__social--kofi:hover {
  color: #ff5e5b;
  border-color: #ff5e5b;
}

.site-footer__social svg {
  width: 16px;
  height: 16px;
}

.site-footer__nav {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.5rem;
}

.site-footer__column {
  min-width: 0;
}

.site-footer__heading {
  margin: 0 0 0.5rem;
  padding: 0;
  border: none;
  font-family: var(--textmode-font);
  font-size: 0.6875rem;
  font-weight: 600;
  line-height: 1.4;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--vp-c-text-2);
}

.site-footer__list {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-footer__link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  border-radius: 4px;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.2s ease;
}

.site-footer__link:hover {
  color: var(--vp-c-brand-1);
}

.site-footer__external {
  width: 12px;
  height: 12px;
  flex-shrink: 0;
  color: var(--vp-c-text-2);
  opacity: 0.6;
  transition: color 0.2s ease, opacity 0.2s ease;
}

.site-footer__link:hover .site-footer__external {
  color: var(--vp-c-brand-1);
  opacity: 1;
}

.site-footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--vp-c-divider);
}

.site-footer__copyright,
.site-footer__legal {
  margin: 0;
  font-size: 0.75rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.site-footer__copyright :deep(a),
.site-footer__legal :deep(a) {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  transition: color 0.2s ease;
}

.site-footer__copyright :deep(a:hover),
.site-footer__legal :deep(a:hover) {
  color: var(--vp-c-brand-2);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.site-footer__legal :deep(.textmode-privacy-settings-trigger) {
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  color: var(--vp-c-brand-1);
  cursor: pointer;
  transition: color 0.2s ease;
}

.site-footer__legal :deep(.textmode-privacy-settings-trigger:hover) {
  color: var(--vp-c-brand-2);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.site-footer__link:focus-visible,
.site-footer__brand-link:focus-visible,
.site-footer__social:focus-visible,
.site-footer__legal :deep(.textmode-privacy-settings-trigger:focus-visible) {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.site-footer__social--sponsors:focus-visible {
  outline-color: #db61a2;
}

.site-footer__social--kofi:focus-visible {
  outline-color: #ff5e5b;
}

@container (min-width: 640px) {
  .site-footer__nav {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .site-footer__brand {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
  }

  .site-footer__social {
    width: 32px;
    height: 32px;
  }
}

@container (min-width: 900px) {
  .site-footer__top {
    grid-template-columns: minmax(200px, 300px) minmax(0, 1fr);
    gap: 2rem 2.5rem;
  }

  .site-footer__brand {
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
  }
}
</style>
