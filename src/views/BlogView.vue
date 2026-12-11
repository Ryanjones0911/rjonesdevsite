<script setup lang="ts">
const posts = [
  {
    title: 'Where Justice Begins',
    slug: 'derrida',
    year: 2026
  },
  {
    title: 'The Earth Without a World',
    slug: 'nancy',
    year: 2026
  }
]
</script>

<template>
  <main>
    <h1>Writing</h1>
    <p class="intro">A collection of essays and other writings.</p>

    <div class="posts">
      <RouterLink
        v-for="post in posts"
        :key="post.slug"
        :to="`/blog/${post.slug}`"
        class="post"
      >
        <div class="metadata">
          <span>{{ post.category }}</span>
          <span>{{ post.year }}</span>
        </div>

        <h2>{{ post.title }}</h2>
        <p class="subtitle">{{ post.subtitle }}</p>
      </RouterLink>
    </div>
  </main>
</template>

<style scoped>
main {
  display: block;
  min-height: 0;
  height: auto;
  align-content: start;
  box-sizing: border-box;
  width: 100%;
  max-width: 850px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
}

h1 {
  text-align: center;
  margin: 0 0 0.5rem;
  font-size: 2.5rem;
  font-weight: 500;
}

.intro {
  text-align: center;
  font-style: italic;
  color: #777;
  margin: 0;
}

.posts {
  margin-top: 2.5rem;
  width: 100%;
}

.post {
  display: block;
  padding: 1.5rem 0;
  border-top: 1px solid #ddd;
  text-decoration: none;
  text-align: left;
  color: inherit;
}

.post:last-child {
  border-bottom: 1px solid #ddd;
}

.post:hover h2 {
  text-decoration: underline;
}

.metadata {
  display: flex;
  justify-content: space-between;
  color: #777;
  font-size: 0.9rem;
}

.post h2 {
  font-size: 1.6rem;
  font-weight: 500;
  margin: 0.5rem 0 0.25rem;
}

.subtitle {
  font-style: italic;
  margin: 0;
}

@media (max-width: 600px) {
  main {
    padding: 2rem 1rem;
  }

  .post h2 {
    font-size: 1.4rem;
  }
}
</style>
