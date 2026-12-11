<script setup lang="ts">
import { marked } from 'marked'
import { useRoute } from 'vue-router'
import { computed } from 'vue'
const route = useRoute()

const posts = import.meta.glob('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
})

const content = computed(() => {
  const path = `../posts/${route.params.slug}.md`
  const essay = posts[path] as string | undefined

  if (!essay) {
    return '<h1>Article not found</h1>'
  }

  return marked.parse(essay)
})

</script>
<template>
  <main>
    <article v-html="content"></article>
  </main>
</template>


<style scoped>
main {
  max-width: 650px;
  margin: 3rem auto;
  padding: 0 1.5rem;
  font-size: 1.2rem;
  line-height: 1.5;
}
</style>




