<template>
  <header class="app-header">
    <div class="header-inner">
      <router-link to="/" class="logo">
        <span class="logo-mark">F</span>
        <span class="logo-text">olio</span>
      </router-link>
      <nav class="header-nav">
        <router-link to="/" class="nav-link">Archive</router-link>
        <button class="nav-back" v-if="showBack" @click="goBack">
          ← Back
        </button>
      </nav>
    </div>
    <div class="header-rule"></div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const showBack = computed(() => route.name !== 'home')
function goBack() { router.back() }
</script>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: color-mix(in srgb, var(--color-bg) 90%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
.header-inner {
  max-width: 900px;
  margin: 0 auto;
  padding: 1.2rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.logo {
  text-decoration: none;
  display: flex;
  align-items: baseline;
  gap: 0;
}
.logo-mark {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 900;
  font-style: italic;
  color: var(--color-accent);
  line-height: 1;
}
.logo-text {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 400;
  color: var(--color-text);
  line-height: 1;
}
.header-nav {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}
.nav-link {
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-muted);
  text-decoration: none;
  transition: color 0.2s;
}
.nav-link:hover,
.nav-link.router-link-active {
  color: var(--color-text);
}
.nav-back {
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  background: none;
  border: none;
  color: var(--color-muted);
  cursor: pointer;
  padding: 0;
  transition: color 0.2s;
  font-family: var(--font-body);
}
.nav-back:hover { color: var(--color-text); }
.header-rule {
  height: 1px;
  background: var(--color-border);
}
</style>
