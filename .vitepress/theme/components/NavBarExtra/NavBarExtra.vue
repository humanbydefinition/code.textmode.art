<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, useId, useSSRContext, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import type { DefaultTheme, SSGContext } from 'vitepress'

defineOptions({ name: 'NavBarExtra' })

interface SocialLinkItem {
  link: string
  icon: DefaultTheme.SocialLinkIcon
  label: string
  ariaLabel: string
  accent?: 'sponsors' | 'kofi'
  group: 'community' | 'support'
}

const KNOWN_SOCIAL_LABELS: Record<string, string> = {
  bluesky: 'Bluesky',
  discord: 'Discord',
  facebook: 'Facebook',
  github: 'GitHub',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  mastodon: 'Mastodon',
  npm: 'npm',
  slack: 'Slack',
  x: 'X',
  youtube: 'YouTube'
}

const { theme } = useData()
const route = useRoute()

const popoverId = `vp-nav-extra-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLButtonElement | null>(null)
const popoverRef = ref<HTMLElement | null>(null)

const isOpen = ref(false)
const hoverPreview = ref(false)
const fallbackStyles = ref<Record<string, string>>({})
const supportsNativePopover = ref(true)

function getLinkMetadata(link: string): { accent?: 'sponsors' | 'kofi'; group: 'community' | 'support' } {
  if (/github\.com\/sponsors/i.test(link)) {
    return { accent: 'sponsors', group: 'support' }
  }
  if (/ko-fi\.com/i.test(link)) {
    return { accent: 'kofi', group: 'support' }
  }
  return { group: 'community' }
}

const socialItems = computed<SocialLinkItem[]>(() => {
  const links = theme.value.socialLinks ?? []
  return links.map((item) => {
    const iconName = typeof item.icon === 'string' ? item.icon : ''
    const fallbackLabel = iconName
      ? (KNOWN_SOCIAL_LABELS[iconName.toLowerCase()] ??
          iconName.charAt(0).toUpperCase() + iconName.slice(1))
      : 'External link'
    const label = item.ariaLabel?.trim() || fallbackLabel
    const { accent, group } = getLinkMetadata(item.link)
    return {
      link: item.link,
      icon: item.icon,
      label,
      ariaLabel: `${label} (opens in a new tab)`,
      accent,
      group
    }
  })
})

const communityItems = computed(() => socialItems.value.filter((item) => item.group === 'community'))
const supportItems = computed(() => socialItems.value.filter((item) => item.group === 'support'))

const hasExtraContent = computed(() => socialItems.value.length > 0)

if (import.meta.env.SSR) {
  const ssrContext = useSSRContext<SSGContext>()
  for (const item of socialItems.value) {
    if (typeof item.icon === 'string') {
      ssrContext?.vpSocialIcons.add(item.icon)
    }
  }
}

function getSocialIconHtml(icon: DefaultTheme.SocialLinkIcon): string {
  if (typeof icon === 'object') {
    return icon.svg
  }
  return `<span class="vpi-social-${icon}"></span>`
}

function applySocialIconFallbacks() {
  const container = popoverRef.value
  if (!container) return

  const icons = container.querySelectorAll<HTMLElement>('[data-social-icon]')
  icons.forEach((wrapper) => {
    const iconName = wrapper.dataset.socialIcon
    const span = wrapper.firstElementChild
    if (
      iconName &&
      span instanceof HTMLElement &&
      span.className.startsWith('vpi-social-') &&
      (getComputedStyle(span).maskImage || getComputedStyle(span).webkitMaskImage) === 'none'
    ) {
      span.style.setProperty(
        '--icon',
        `url('https://api.iconify.design/simple-icons/${iconName}.svg')`
      )
    }
  })
}

function supportsAnchorPositioning(): boolean {
  return typeof CSS !== 'undefined' && CSS.supports('position-area', 'block-end')
}

function updateFallbackPosition() {
  if (supportsAnchorPositioning()) {
    fallbackStyles.value = {}
    return
  }

  const trigger = triggerRef.value
  const popover = popoverRef.value
  if (!trigger || !popover) return

  const triggerRect = trigger.getBoundingClientRect()
  const popoverRect = popover.getBoundingClientRect()
  const margin = 8
  const gap = 8

  let top = triggerRect.bottom + gap
  if (top + popoverRect.height > window.innerHeight - margin) {
    top = Math.max(margin, triggerRect.top - popoverRect.height - gap)
  }

  let left = triggerRect.right - popoverRect.width
  left = Math.max(margin, Math.min(left, window.innerWidth - popoverRect.width - margin))

  fallbackStyles.value = {
    top: `${Math.round(top)}px`,
    left: `${Math.round(left)}px`
  }
}

function openPopover() {
  const popover = popoverRef.value
  if (!popover) return

  if (supportsNativePopover.value) {
    if (!popover.matches(':popover-open')) {
      popover.showPopover()
    }
    return
  }

  isOpen.value = true
  nextTick(updateFallbackPosition)
}

function closePopover() {
  hoverPreview.value = false
  const popover = popoverRef.value
  if (!popover) return

  if (supportsNativePopover.value) {
    if (popover.matches(':popover-open')) {
      popover.hidePopover()
    }
    return
  }

  isOpen.value = false
}

function handleTriggerClick(event: MouseEvent) {
  if (hoverPreview.value && isOpen.value) {
    // Clicking while hover-previewed pins the popover open instead of toggling closed.
    hoverPreview.value = false
    event.preventDefault()
    return
  }

  if (!supportsNativePopover.value) {
    event.preventDefault()
    if (isOpen.value) {
      closePopover()
    } else {
      openPopover()
    }
  }
}

function handlePointerEnter(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  if (typeof window === 'undefined' || !window.matchMedia('(hover: hover)').matches) return
  if (isOpen.value) return

  hoverPreview.value = true
  openPopover()
}

function handlePointerLeave(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  if (!hoverPreview.value) return

  const related = event.relatedTarget as Node | null
  if (related && (rootRef.value?.contains(related) || popoverRef.value?.contains(related))) {
    return
  }

  closePopover()
}

function handleFocusOut(event: FocusEvent) {
  if (!isOpen.value) return
  const related = event.relatedTarget as Node | null
  if (related && (rootRef.value?.contains(related) || popoverRef.value?.contains(related))) {
    return
  }
  closePopover()
}

function handleToggle(event: Event) {
  const toggleEvent = event as ToggleEvent
  const nextOpen = toggleEvent.newState === 'open'
  isOpen.value = nextOpen

  if (nextOpen) {
    nextTick(() => {
      applySocialIconFallbacks()
      updateFallbackPosition()
    })
  } else {
    hoverPreview.value = false
  }
}

function handleDocumentPointerDown(event: PointerEvent) {
  if (supportsNativePopover.value || !isOpen.value) return
  const target = event.target as Node | null
  if (target && (rootRef.value?.contains(target) || popoverRef.value?.contains(target))) {
    return
  }
  closePopover()
}

function handleDocumentKeyDown(event: KeyboardEvent) {
  if (supportsNativePopover.value || !isOpen.value) return
  if (event.key === 'Escape') {
    closePopover()
    triggerRef.value?.focus()
  }
}

function handleWindowResize() {
  if (!isOpen.value) return
  if (!supportsAnchorPositioning()) {
    updateFallbackPosition()
  }
}

watch(
  () => route.path,
  () => {
    closePopover()
  }
)

onMounted(() => {
  const hasNative =
    typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover')
  supportsNativePopover.value = hasNative

  if (popoverRef.value) {
    if (hasNative) {
      popoverRef.value.setAttribute('popover', 'auto')
    } else {
      popoverRef.value.removeAttribute('popover')
    }
  }

  nextTick(applySocialIconFallbacks)

  document.addEventListener('pointerdown', handleDocumentPointerDown)
  document.addEventListener('keydown', handleDocumentKeyDown)
  window.addEventListener('resize', handleWindowResize, { passive: true })
})

onUnmounted(() => {
  document.removeEventListener('pointerdown', handleDocumentPointerDown)
  document.removeEventListener('keydown', handleDocumentKeyDown)
  window.removeEventListener('resize', handleWindowResize)
})
</script>

<template>
  <div
    v-if="hasExtraContent"
    ref="rootRef"
    class="VPNavBarExtra nav-extra"
    @pointerenter="handlePointerEnter"
    @pointerleave="handlePointerLeave"
    @focusout="handleFocusOut"
  >
    <button
      ref="triggerRef"
      type="button"
      class="nav-extra__trigger"
      :class="{ 'is-open': isOpen }"
      aria-label="More links"
      :aria-expanded="isOpen ? 'true' : 'false'"
      :aria-controls="popoverId"
      :popovertarget="supportsNativePopover ? popoverId : undefined"
      :popovertargetaction="supportsNativePopover ? 'toggle' : undefined"
      @click="handleTriggerClick"
    >
      <svg
        class="nav-extra__dots"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="4.5" cy="10" r="1.5" />
        <circle cx="10" cy="10" r="1.5" />
        <circle cx="15.5" cy="10" r="1.5" />
      </svg>
    </button>

    <nav
      :id="popoverId"
      ref="popoverRef"
      class="nav-extra__popover"
      :class="{ 'is-fallback-open': !supportsNativePopover && isOpen }"
      :style="fallbackStyles"
      popover="auto"
      aria-label="Community links"
      @toggle="handleToggle"
      @pointerleave="handlePointerLeave"
    >
      <ul v-if="communityItems.length" class="nav-extra__list">
        <li v-for="item in communityItems" :key="item.link" class="nav-extra__item">
          <a
            class="nav-extra__link"
            :href="item.link"
            :aria-label="item.ariaLabel"
            target="_blank"
            rel="noreferrer noopener"
            @click="closePopover"
          >
            <span
              class="nav-extra__icon"
              :data-social-icon="typeof item.icon === 'string' ? item.icon : undefined"
              aria-hidden="true"
              v-html="getSocialIconHtml(item.icon)"
            />
            <span class="nav-extra__label">{{ item.label }}</span>
            <svg
              class="nav-extra__external"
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
          </a>
        </li>
      </ul>

      <hr
        v-if="communityItems.length && supportItems.length"
        class="nav-extra__divider"
        aria-hidden="true"
      />

      <ul v-if="supportItems.length" class="nav-extra__list">
        <li v-for="item in supportItems" :key="item.link" class="nav-extra__item">
          <a
            class="nav-extra__link"
            :class="item.accent ? `nav-extra__link--${item.accent}` : undefined"
            :href="item.link"
            :aria-label="item.ariaLabel"
            target="_blank"
            rel="noreferrer noopener"
            @click="closePopover"
          >
            <span
              class="nav-extra__icon"
              :data-social-icon="typeof item.icon === 'string' ? item.icon : undefined"
              aria-hidden="true"
              v-html="getSocialIconHtml(item.icon)"
            />
            <span class="nav-extra__label">{{ item.label }}</span>
            <svg
              class="nav-extra__external"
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
          </a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.nav-extra {
  display: none;
  position: relative;
  align-items: center;
  margin-inline-start: 4px;
  margin-inline-end: -6px;
}

.nav-extra__trigger {
  anchor-name: --vp-nav-extra-trigger;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.nav-extra__trigger:hover,
.nav-extra__trigger.is-open {
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-default-soft);
}

.nav-extra__trigger.is-open {
  border-color: var(--vp-c-divider);
}

.nav-extra__trigger:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.nav-extra__dots {
  width: 18px;
  height: 18px;
}

.nav-extra__popover {
  position: fixed;
  inset: auto;
  margin: 0;
  padding: 6px;
  min-inline-size: 188px;
  max-inline-size: calc(100dvw - 24px);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background-color: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
  box-shadow: var(--vp-shadow-3);
  overflow: visible;
  z-index: calc(var(--vp-z-index-nav, 30) + 10);
}

/* Hover bridge between trigger button and popover */
.nav-extra__popover::before {
  content: '';
  position: absolute;
  inset-inline: 0;
  inset-block-end: 100%;
  block-size: 12px;
}

@supports (position-area: block-end) {
  .nav-extra__popover {
    position-anchor: --vp-nav-extra-trigger;
    position-area: block-end span-inline-start;
    position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
    margin-block-start: 8px;
  }
}

.nav-extra__popover:not([popover]) {
  display: none;
}

.nav-extra__popover.is-fallback-open {
  display: block;
}

@media (prefers-reduced-motion: no-preference) {
  .nav-extra__popover[popover] {
    opacity: 0;
    translate: 0 -4px;
    transition:
      opacity 0.14s ease,
      translate 0.14s ease,
      display 0.14s,
      overlay 0.14s;
    transition-behavior: allow-discrete;
  }

  .nav-extra__popover[popover]:popover-open {
    opacity: 1;
    translate: 0 0;
    transition-duration: 0.11s;
  }
}

.nav-extra__list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nav-extra__item {
  margin: 0;
  padding: 0;
}

.nav-extra__link {
  display: flex;
  align-items: center;
  gap: 10px;
  min-block-size: 36px;
  padding: 6px 10px;
  border-radius: 7px;
  color: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.25;
  text-decoration: none;
  white-space: nowrap;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.nav-extra__link:hover {
  background-color: var(--vp-c-default-soft);
  color: var(--vp-c-brand-1);
}

.nav-extra__link:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: -2px;
}

.nav-extra__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  color: var(--vp-c-text-2);
  transition: color 0.2s ease;
}

.nav-extra__link:hover .nav-extra__icon {
  color: var(--vp-c-brand-1);
}

.nav-extra__icon :deep(svg),
.nav-extra__icon :deep([class^='vpi-social-']) {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

.nav-extra__label {
  flex: 1;
}

.nav-extra__external {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
  color: var(--vp-c-text-3);
  opacity: 0.75;
  transition:
    color 0.2s ease,
    opacity 0.2s ease,
    transform 0.2s ease;
}

.nav-extra__link:hover .nav-extra__external {
  color: var(--vp-c-brand-1);
  opacity: 1;
  transform: translate(1px, -1px);
}

.nav-extra__divider {
  margin: 6px 4px;
  border: 0;
  border-top: 1px solid var(--vp-c-divider);
}

.nav-extra__link--sponsors:hover {
  background-color: color-mix(in srgb, #db61a2 12%, transparent);
  color: #db61a2;
}

.nav-extra__link--sponsors:hover .nav-extra__icon,
.nav-extra__link--sponsors:hover .nav-extra__external {
  color: #db61a2;
}

.nav-extra__link--sponsors:focus-visible {
  outline-color: #db61a2;
}

.nav-extra__link--kofi:hover {
  background-color: color-mix(in srgb, #ff5e5b 12%, transparent);
  color: #ff5e5b;
}

.nav-extra__link--kofi:hover .nav-extra__icon,
.nav-extra__link--kofi:hover .nav-extra__external {
  color: #ff5e5b;
}

.nav-extra__link--kofi:focus-visible {
  outline-color: #ff5e5b;
}

@media (forced-colors: active) {
  .nav-extra__trigger.is-open,
  .nav-extra__popover {
    border-color: CanvasText;
  }
}
</style>

<style>
@media (prefers-reduced-motion: no-preference) {
  @starting-style {
    .VPNavBarExtra .nav-extra__popover[popover]:popover-open {
      opacity: 0;
      translate: 0 -4px;
    }
  }
}
</style>
