<template>
  <main class="home-view">
    <section class="home-hero">
      <div class="hero-label">Selected writings</div>
      <h1 class="hero-heading">
        Ideas worth<br /><em>sitting with.</em>
      </h1>
      <p class="hero-sub">An archive of essays, thoughts &amp; long reads.</p>
    </section>

    <section class="posts-section">
      <!-- Loading skeleton -->
      <template v-if="loading">
        <SkeletonLoader :count="5" />
      </template>

      <!-- Error state -->
      <div v-else-if="error" class="fetch-error">
        <span class="error-glyph">✕</span>
        <p>{{ error }}</p>
        <button class="retry-btn" @click="fetchPosts">Retry</button>
      </div>

      <!-- Empty state -->
      <div v-else-if="!posts.length" class="empty-state">
        <p>No posts found.</p>
      </div>

      <!-- Posts list -->
      <TransitionGroup
  v-else
  name="fade-up"
  tag="div"
  class="posts-grid"
  appear
>
  <PostCard
    v-for="(post, i) in posts"
    :key="post.id || post.slug || i"
    :post="post"
    :index="i"
  />
</TransitionGroup>
    </section>

    <footer class="home-footer">
      <span>Folio · {{ new Date().getFullYear() }}</span>
    </footer>
  </main>
</template>

<script setup>
import { onMounted } from 'vue'
import PostCard from '../components/PostCard.vue'
import SkeletonLoader from '../components/SkeletonLoader.vue'
import { usePosts } from '../composables/usePosts.js'

const { posts, loading, error, fetchPosts } = usePosts()
onMounted(fetchPosts)
</script>

<style scoped>
.home-view {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 2rem 4rem;
}

/* Hero */
.home-hero {
  padding: 5rem 0 4rem;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 0;
  position: relative;
}
.hero-label {
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: 1.2rem;
}
.hero-heading {
  font-family: var(--font-display);
  font-size: clamp(2.8rem, 7vw, 5.5rem);
  font-weight: 900;
  line-height: 1.0;
  color: var(--color-text);
  margin-bottom: 1.2rem;
}
.hero-heading em {
  font-style: italic;
  font-weight: 400;
  color: var(--color-accent);
}
.hero-sub {
  font-size: 1rem;
  color: var(--color-muted);
  max-width: 38ch;
  line-height: 1.6;
}

/* Posts */
.posts-section { min-height: 40vh; }

.fetch-error {
  padding: 4rem 0;
  text-align: center;
  color: var(--color-muted);
}
.error-glyph {
  display: block;
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #e55;
}
.fetch-error p { margin-bottom: 1.2rem; }
.retry-btn {
  padding: 0.5rem 1.4rem;
  border: 1.5px solid var(--color-accent);
  background: transparent;
  color: var(--color-accent);
  font-family: var(--font-body);
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s;
}
.retry-btn:hover { background: var(--color-accent); color: var(--color-bg); }

.empty-state {
  padding: 4rem 0;
  text-align: center;
  color: var(--color-muted);
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.25rem;
  padding: 2.5rem 0;
}

@media (max-width: 600px) {
  .posts-grid {
    grid-template-columns: 1fr;
  }
}

/* Transitions */
.fade-up-enter-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.fade-up-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.fade-up-leave-active { transition: opacity 0.3s; }
.fade-up-leave-to { opacity: 0; }

/* Footer */
.home-footer {
  padding: 3rem 0 1rem;
  border-top: 1px solid var(--color-border);
  font-size: 0.75rem;
  color: var(--color-muted);
  letter-spacing: 0.08em;
  margin-top: 2rem;
}




.book-bg{
  z-index: 1 !important;
}

main.home-view {
    position: relative;
    z-index: 9;
}
</style>
