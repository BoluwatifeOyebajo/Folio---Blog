<template>
  <div class="book-bg" aria-hidden="true">
    <img v-for="(src, i) in images" :key="i" :src="src" alt="" loading="lazy" />
  </div>
</template>

<script setup>
const images = [
  'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=85',
  'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=85',
  'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=85',
  'https://images.unsplash.com/photo-1526243741027-444d633d7365?w=800&q=85',
  'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=85',
  'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&q=85',
  'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=85',
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=85',
  'https://images.unsplash.com/photo-1550399105-c4db5fb85c18?w=800&q=85',
]
</script>