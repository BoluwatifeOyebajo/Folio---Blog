<template>
  <slot v-if="!hasError" />
  <div v-else class="error-boundary">
    <div class="error-inner">
      <span class="error-icon">⚠</span>
      <h2>Something went wrong</h2>
      <p>{{ errorMessage }}</p>
      <button class="retry-btn" @click="reset">Try again</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ErrorBoundary',
  data() {
    return {
      hasError: false,
      errorMessage: ''
    }
  },
  errorCaptured(err, instance, info) {
    this.hasError = true
    this.errorMessage = err?.message || 'An unexpected error occurred.'
    console.error('[ErrorBoundary]', err, info)
    return false // prevent propagation
  },
  methods: {
    reset() {
      this.hasError = false
      this.errorMessage = ''
    }
  }
}
</script>

<style scoped>
.error-boundary {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40vh;
  padding: 3rem;
}
.error-inner {
  text-align: center;
  max-width: 380px;
}
.error-icon {
  display: block;
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}
.error-inner h2 {
  font-family: var(--font-display);
  font-size: 1.6rem;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}
.error-inner p {
  font-size: 0.9rem;
  color: var(--color-muted);
  margin-bottom: 1.5rem;
  line-height: 1.6;
}
.retry-btn {
  display: inline-block;
  padding: 0.6rem 1.6rem;
  border: 1.5px solid var(--color-accent);
  background: transparent;
  color: var(--color-accent);
  font-family: var(--font-body);
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s;
}
.retry-btn:hover {
  background: var(--color-accent);
  color: var(--color-bg);
}
</style>
