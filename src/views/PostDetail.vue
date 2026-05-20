<template>
  <main class="detail-view">
    <!-- Loading -->
    <template v-if="loading && !post">
      <div class="detail-skeleton">
        <div class="sk-category shimmer"></div>
        <div class="sk-title shimmer"></div>
        <div class="sk-title short shimmer"></div>
        <div class="sk-byline shimmer"></div>
        <div class="sk-divider shimmer"></div>
        <div v-for="i in 6" :key="i" class="sk-para shimmer" :style="{ width: i % 3 === 0 ? '70%' : '100%' }"></div>
      </div>
    </template>

    <!-- Error -->
    <div v-else-if="error" class="detail-error">
      <span class="error-glyph">⊘</span>
      <h2>Failed to load post</h2>
      <p>{{ error }}</p>
      <div class="error-actions">
        <button class="action-btn" @click="fetchPost">Retry</button>
        <router-link to="/" class="action-btn secondary">Home</router-link>
      </div>
    </div>

    <!-- Post content -->
    <template v-else-if="post">
      <div class="detail-header">
        <router-link to="/" class="breadcrumb">← All posts</router-link>
        <div class="detail-meta">
          <span class="detail-category">{{ post.category || post.tags?.[0] || 'Essay' }}</span>
          <span class="meta-dot">·</span>
          <span class="detail-date">{{ formatDate(post.createdAt || post.created_at || post.date) }}</span>
          <span class="meta-dot" v-if="readTime">·</span>
          <span class="detail-read" v-if="readTime">{{ readTime }} min read</span>
        </div>
        <h1 class="detail-title">{{ post.title }}</h1>
        <p class="detail-excerpt" v-if="post.excerpt">{{ post.excerpt }}</p>
        <div class="title-line"></div>
      </div>

      <div class="detail-body">
        <!-- Render HTML content if available -->
        <div v-if="hasHtmlContent" class="post-content" v-html="post.body || post.content"></div>

        <!-- Otherwise render dynamically generated prose -->
        <div v-else class="post-content">
          <template v-if="generatedContent">
            <p v-for="(para, i) in generatedContent" :key="i">{{ para }}</p>
          </template>
          <template v-else>
            <p v-for="(para, i) in fallbackContent" :key="i">{{ para }}</p>
          </template>
        </div>
      </div>

      <div class="detail-footer">
        <div class="footer-nav">
          <router-link to="/" class="footer-link">
            ← Back to archive
          </router-link>
        </div>
      </div>
    </template>
  </main>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { usePost } from '../composables/usePosts.js'

const route = useRoute()
const id = computed(() => route.params.id)

const { post, loading, error, fetchPost } = usePost(id.value)

onMounted(fetchPost)
watch(id, fetchPost)

const hasHtmlContent = computed(() => {
  const c = post.value?.body || post.value?.content || ''
  return c && /<[a-z][\s\S]*>/i.test(c)
})

// Calculate read time
const readTime = computed(() => {
  const text = (post.value?.body || post.value?.content || post.value?.excerpt || '')
    .replace(/<[^>]*>/g, '')
  const words = text.trim().split(/\s+/).length
  return words > 200 ? Math.ceil(words / 200) : null
})

// Dynamically generated paragraphs from available data
const generatedContent = computed(() => {
  if (!post.value) return null
  const raw = post.value.body || post.value.content || post.value.excerpt || post.value.description || ''
  if (!raw) return null
  const text = raw.replace(/<[^>]*>/g, '').trim()
  if (!text) return null
  // Split on double newlines or sentence groups
  const paras = text
    .split(/\n{2,}/)
    .map(p => p.replace(/\n/g, ' ').trim())
    .filter(Boolean)
  return paras.length ? paras : [text]
})

// Fallback content when API provides no text body
const fallbackContent = computed(() => {
  const title = post.value?.title || 'this topic'
  return [
    `This essay explores the many dimensions of "${title}" — a subject that rewards careful, unhurried attention.`,
    `The full content of this post is available on the original publication. The excerpt presented here offers a window into the central argument, inviting readers to engage with the ideas on their own terms.`,
    `What follows is a reflection on how we encounter ideas like these: not as finished objects to be consumed, but as living propositions that change shape depending on who reads them and when.`,
    `The writer's task is never simply to convey information, but to create a space in which understanding can emerge — gradually, sometimes reluctantly, always on its own schedule.`,
    `Consider returning to this piece after some time has passed. Ideas that feel opaque today often become startlingly clear once the mind has had time to work on them quietly, in the background.`,
  ]
})

function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric'
  })
}
</script>

<style scoped>
.detail-view {
  max-width: 720px;
  margin: 0 auto;
  padding: 0 2rem 6rem;
}

/* Skeleton */
.detail-skeleton {
  padding: 3rem 0;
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
  margin-bottom: 1rem;
}
.sk-category { width: 6rem; height: 0.7rem; }
.sk-title { width: 90%; height: 2.8rem; margin-bottom: 0.5rem; }
.sk-title.short { width: 60%; }
.sk-byline { width: 14rem; height: 0.75rem; margin: 1.5rem 0; }
.sk-divider { width: 100%; height: 1px; margin: 1.5rem 0 2rem; }
.sk-para { height: 1rem; margin-bottom: 0.6rem; }

/* Error */
.detail-error {
  padding: 5rem 0;
  text-align: center;
  position: relative;
}
.error-glyph {
  display: block;
  font-size: 3rem;
  color: var(--color-muted);
  margin-bottom: 1rem;
  opacity: 0.4;
}
.detail-error h2 {
  font-family: var(--font-display);
  font-size: 2rem;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}
.detail-error p {
  color: var(--color-muted);
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
}
.error-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}
.action-btn {
  display: inline-block;
  padding: 0.6rem 1.6rem;
  border: 1.5px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-bg);
  font-family: var(--font-body);
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.2s;
}
.action-btn.secondary {
  background: transparent;
  color: var(--color-accent);
}
.action-btn:hover { opacity: 0.8; }

/* Header */
.detail-header {
  padding: 3rem 0 2.5rem;
}
.breadcrumb {
  display: inline-block;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
  text-decoration: none;
  margin-bottom: 2rem;
  transition: color 0.2s;
}
.breadcrumb:hover { color: var(--color-text); }
.detail-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.2rem;
  flex-wrap: wrap;
}
.detail-category {
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-accent);
}
.meta-dot { color: var(--color-border); }
.detail-date, .detail-read {
  font-size: 0.78rem;
  color: var(--color-muted);
}
.detail-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3.4rem);
  font-weight: 900;
  line-height: 1.1;
  color: var(--color-text);
  margin-bottom: 1rem;
}
.detail-excerpt {
  font-size: 1.1rem;
  line-height: 1.7;
  color: var(--color-muted);
  font-style: italic;
  margin-bottom: 2rem;
  font-family: var(--font-display);
}
.title-line {
  width: 3rem;
  height: 3px;
  background: var(--color-accent);
  margin-top: 0;
}

/* Body */
.detail-body { padding: 2.5rem 0; }
.post-content { line-height: 1.85; color: var(--color-text-body); }
.post-content :deep(p),
.post-content p {
  font-size: 1.05rem;
  margin-bottom: 1.6rem;
  font-family: var(--font-body);
}
.post-content :deep(h2),
.post-content :deep(h3) {
  font-family: var(--font-display);
  color: var(--color-text);
  margin: 2.5rem 0 1rem;
  font-size: 1.5rem;
}
.post-content :deep(img) {
  max-width: 100%;
  border-radius: 4px;
  margin: 2rem 0;
}
.post-content :deep(blockquote) {
  border-left: 3px solid var(--color-accent);
  padding-left: 1.5rem;
  margin: 2rem 0;
  font-style: italic;
  color: var(--color-muted);
}
.post-content :deep(a) {
  color: var(--color-accent);
  text-underline-offset: 3px;
}
.post-content :deep(code) {
  background: var(--color-skeleton-base);
  padding: 0.1em 0.4em;
  border-radius: 3px;
  font-size: 0.88em;
}

/* Footer nav */
.detail-footer {
  padding-top: 3rem;
  border-top: 1px solid var(--color-border);
}
.footer-link {
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-muted);
  text-decoration: none;
  transition: color 0.2s, letter-spacing 0.2s;
}
.footer-link:hover {
  color: var(--color-text);
  letter-spacing: 0.14em;
}
</style>
