<template>
  <div class="skeleton-wrap">
    <div v-for="i in count" :key="i" class="skeleton-card">
      <div class="sk-num shimmer"></div>
      <div class="sk-body">
        <div class="sk-meta shimmer"></div>
        <div class="sk-title shimmer"></div>
        <div class="sk-title short shimmer"></div>
        <div class="sk-text shimmer"></div>
        <div class="sk-text shimmer"></div>
        <div class="sk-text short shimmer"></div>
        <div class="sk-link shimmer"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({ count: { type: Number, default: 4 } })
</script>

<style scoped>
.skeleton-wrap { padding: 0; }
.skeleton-card {
  display: grid;
  grid-template-columns: 3.5rem 1fr;
  gap: 1.5rem;
  padding: 2.5rem 0;
  border-top: 1px solid var(--color-border);
}
@keyframes shimmer {
  0% { background-position: -600px 0; }
  100% { background-position: 600px 0; }
}
.shimmer {
  background: linear-gradient(
    90deg,
    var(--color-skeleton-base) 25%,
    var(--color-skeleton-shine) 50%,
    var(--color-skeleton-base) 75%
  );
  background-size: 1200px 100%;
  animation: shimmer 1.6s infinite linear;
  border-radius: 3px;
}
.sk-num { width: 2rem; height: 1rem; }
.sk-meta { width: 12rem; height: 0.8rem; margin-bottom: 1rem; }
.sk-title { width: 80%; height: 1.7rem; margin-bottom: 0.4rem; }
.sk-title.short { width: 50%; margin-bottom: 1rem; }
.sk-text { width: 90%; height: 0.85rem; margin-bottom: 0.5rem; }
.sk-text.short { width: 60%; margin-bottom: 1rem; }
.sk-link { width: 7rem; height: 0.8rem; }
</style>
