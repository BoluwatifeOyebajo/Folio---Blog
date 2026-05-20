import { ref, computed } from "vue";

const BASE_URL = "https://api.oluwasetemi.dev";

// Module-level cache so data persists across navigations
const postsCache = ref(null);
const postCache = ref({});

export function usePosts() {
  const loading = ref(false);
  const error = ref(null);
  const posts = ref([]);

  async function fetchPosts() {
    if (postsCache.value) {
      posts.value = postsCache.value;
      return;
    }
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch(`${BASE_URL}/posts`);
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      const data = await res.json();
      // Normalise: API might return array or { data: [...] } or { posts: [...] }
      const list = Array.isArray(data)
        ? data
        : (data.data ?? data.posts ?? data.results ?? []);
      postsCache.value = list;
      posts.value = list;
    } catch (err) {
      error.value = err.message || "Failed to load posts";
    } finally {
      loading.value = false;
    }
  }

  return { posts, loading, error, fetchPosts };
}

export function usePost(id) {
  const loading = ref(false);
  const error = ref(null);
  const post = ref(null);

  async function fetchPost() {
    const cached = postCache.value[id];
    if (cached) {
      post.value = cached;
      return;
    }
    // Try finding from the posts list cache first
    if (postsCache.value) {
      const found = postsCache.value.find(
        (p) => String(p.id) === String(id) || p.slug === id,
      );
      if (found) {
        postCache.value[id] = found;
        post.value = found;
        // Silently try to fetch full post in background
        fetchFull();
        return;
      }
    }
    await fetchFull();
  }

  async function fetchFull() {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch(`${BASE_URL}/api/post/${id}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      const data = await res.json();
      const record = data.data ?? data.post ?? data;
      postCache.value[id] = record;
      post.value = record;
    } catch (err) {
      error.value = err.message || "Failed to load post";
    } finally {
      loading.value = false;
    }
  }

  return { post, loading, error, fetchPost };
}
