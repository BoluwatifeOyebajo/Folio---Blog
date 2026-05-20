<template>
  <div class="app-shell">
    <BookBackground /> 
    <AppHeader />
    <ErrorBoundary>
      <Suspense>
        <template #default>
          <RouterView v-slot="{ Component, route }">
            <Transition :name="transitionName" mode="out-in">
              <component :is="Component" :key="route.fullPath" />
            </Transition>
          </RouterView>
        </template>
        <template #fallback>
          <div class="suspense-fallback">
            <div class="spinner"></div>
            <span>Loading…</span>
          </div>
        </template>
      </Suspense>
    </ErrorBoundary>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import ErrorBoundary from './components/ErrorBoundary.vue'
import BookBackground from './components/BookBackground.vue'

const route = useRoute()
const transitionName = computed(() => route.meta.transition || 'page')
</script>

<style>
/* ─── Design Tokens ─── */
:root {
  --font-display: 'Inter', 'DM Sans', system-ui, sans-serif;
  --font-body: 'Inter', 'DM Sans', system-ui, sans-serif;

  --color-bg: rgba(15, 12, 10, 0.75);
  --color-surface: rgba(255, 255, 255, 0.06);
  --color-surface-hover: rgba(255, 255, 255, 0.11);
  --color-text: #f0ece4;
  --color-text-body: #d4cfc7;
  --color-muted: #9a9189;
  --color-accent: #e8874a;
  --color-accent-dim: rgba(232, 135, 74, 0.15);
  --color-border: rgba(255, 255, 255, 0.1);
  --color-skeleton-base: rgba(255,255,255,0.05);
  --color-skeleton-shine: rgba(255,255,255,0.1);
}

/* ─── Reset ─── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html {
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-body);
  color: var(--color-text);
  min-height: 100vh;
  background: #0a0705;
  overflow-x: hidden;
}

/* ─── Book Collage Background ─── */
.book-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 34vh);
  gap: 3px;
  pointer-events: none;
}

.book-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: saturate(0.6) brightness(0.45) sepia(0.3);
  transition: filter 0.4s;
}

/* dark vignette overlay over the collage */
.book-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at center, transparent 30%, rgba(10,7,5,0.7) 100%),
    linear-gradient(to bottom, rgba(10,7,5,0.4) 0%, transparent 20%, transparent 80%, rgba(10,7,5,0.6) 100%);
  z-index: 1;
}

/* ─── App Shell sits above background ─── */
.app-shell {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  background: transparent;
}

/* ─── Noise grain overlay ─── */
.app-shell::before {
  content: '';
  position: fixed;
  inset: 0;
  opacity: 0.5;
  pointer-events: none;
  z-index: 2;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
background-color: #000000;
mix-blend-mode: multiply;
}

/* ─── Router Transitions ─── */
.page-enter-active, .page-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.page-enter-from { opacity: 0; transform: translateY(16px); }
.page-leave-to   { opacity: 0; transform: translateY(-8px); }

/* ─── Suspense Fallback ─── */
.suspense-fallback {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  gap: 1rem;
  color: var(--color-muted);
  font-size: 0.85rem;
  letter-spacing: 0.05em;
}
@keyframes spin { to { transform: rotate(360deg); } }
.spinner {
  width: 1.5rem; height: 1.5rem;
  border: 2px solid var(--color-border);
  border-top-color: var(--color-accent);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

/* ─── Scrollbar ─── */
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.25); }

/* ─── Selection ─── */
::selection {
  background: color-mix(in srgb, var(--color-accent) 35%, transparent);
  color: #fff;
}

/* ─── Mobile ─── */
@media (max-width: 600px) {
  .book-bg {
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(5, 25vh);
  }
}
</style>