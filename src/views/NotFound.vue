<template>
  <main class="not-found">
    <div class="nf-inner">
      <div class="nf-number">404</div>
      <div class="nf-line"></div>
      <h1 class="nf-title">Page not found</h1>
      <p class="nf-sub">
        The page you're looking for doesn't exist, was moved, or perhaps never was.
      </p>
      <div class="nf-actions">
        <router-link to="/" class="nf-btn primary">← Back to Home</router-link>
        <button class="nf-btn secondary" @click="goBack">Previous page</button>
      </div>
    </div>
    <div class="nf-deco" aria-hidden="true">
      <span>404</span>
    </div>
  </main>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
</script>

<style scoped>
.not-found {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 2rem;
  min-height: 70vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
}
.nf-inner {
  position: relative;
  z-index: 2;
  padding: 4rem 0;
}
.nf-number {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.5em;
  color: var(--color-accent);
  text-transform: uppercase;
  margin-bottom: 1.5rem;
}
.nf-line {
  width: 3rem;
  height: 3px;
  background: var(--color-accent);
  margin-bottom: 1.5rem;
}
.nf-title {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 900;
  color: var(--color-text);
  line-height: 1.05;
  margin-bottom: 1.2rem;
}
.nf-sub {
  font-size: 1rem;
  color: var(--color-muted);
  max-width: 42ch;
  line-height: 1.7;
  margin-bottom: 2.5rem;
}
.nf-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}
.nf-btn {
  display: inline-block;
  padding: 0.7rem 1.8rem;
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s;
  border: 1.5px solid var(--color-accent);
}
.nf-btn.primary {
  background: var(--color-accent);
  color: var(--color-bg);
}
.nf-btn.primary:hover { opacity: 0.05; }
.nf-btn.secondary {
  background: transparent;
  color: var(--color-accent);
}
.nf-btn.secondary:hover {
  background: color-mix(in srgb, var(--color-accent) 10%, transparent);
}

/* Giant decorative 404 */
.nf-deco {
  position: relative;
  right: -2rem;
  top: 50%;
  transform: translateY(-50%);
  z-index: 9;
  pointer-events: none;
  user-select: none;
}
.nf-deco span {
  font-family: var(--font-display);
  font-size: clamp(8rem, 22vw, 18rem);
  font-weight: 900;
  color: var(--color-border);
  opacity: 0.3;
  line-height: 1;
  display: block;
}
</style>
