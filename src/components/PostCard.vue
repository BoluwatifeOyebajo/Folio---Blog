<template>
  <article class="post-card" @mouseenter="hovered = true" @mouseleave="hovered = false">
    <div class="card-inner">
      <div class="card-top">
        <span class="card-category">{{ post.category || post.tags?.[0] || 'Essay' }}</span>
        <span class="card-date">{{ formatDate(post.createdAt || post.created_at || post.date) }}</span>
      </div>

      <h2 class="card-title">{{ post.title }}</h2>
      <p class="card-excerpt">{{ excerpt }}</p>

      <div class="card-footer">
        <span class="card-num">{{ String(index + 1).padStart(2, '0') }}</span>
        <router-link
          :to="{ name: 'post-detail', params: { id: post.id || post.slug } }"
          class="card-link"
        >
          Read essay
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </router-link>
      </div>
    </div>
    <div class="card-glow" :class="{ active: hovered }"></div>
  </article>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  post: { type: Object, required: true },
  index: { type: Number, default: 0 }
})

const hovered = ref(false)

const excerpt = computed(() => {
  const raw = props.post.excerpt || props.post.body || props.post.content || props.post.description || ''
  const text = raw.replace(/<[^>]*>/g, '')
  return text.length > 160 ? text.slice(0, 160) + '…' : text
})

function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric'
  })
}
</script>

<style scoped>
.post-card {
  position: relative;
  border-radius: 12px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  overflow: hidden;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
              border-color 0.3s ease,
              background 0.3s ease;
  cursor: default;
}
.post-card:hover {
  transform: translateY(-6px);
  border-color: rgba(232, 135, 74, 0.4);
  background: var(--color-surface-hover);
}

.card-inner {
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 0.75rem;
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.card-category {
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-accent);
  background: var(--color-accent-dim);
  padding: 0.25rem 0.65rem;
  border-radius: 20px;
}

.card-date {
  font-size: 0.72rem;
  color: var(--color-muted);
  font-weight: 400;
}

.card-title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--color-text);
  transition: color 0.2s;
  letter-spacing: -0.01em;
}
.post-card:hover .card-title {
  color: var(--color-accent);
}

.card-excerpt {
  font-size: 0.85rem;
  line-height: 1.7;
  color: var(--color-muted);
  flex: 1;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
}

.card-num {
  font-size: 0.7rem;
  font-weight: 700;
  color: rgba(255,255,255,0.15);
  letter-spacing: 0.1em;
}

.card-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent);
  text-decoration: none;
  transition: gap 0.2s ease;
}
.card-link:hover { gap: 0.7rem; }

/* Glow on hover */
.card-glow {
  position: absolute;
  inset: 0;
  border-radius: 12px;
  opacity: 0;
  transition: opacity 0.4s ease;
  background: radial-gradient(circle at 50% 0%, rgba(232,135,74,0.12), transparent 70%);
  pointer-events: none;
}
.card-glow.active { opacity: 1; }
</style>