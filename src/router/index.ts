import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import ProjectsView from '@/views/ProjectsView.vue'
import BlogView from '@/views/BlogView.vue'
import PostView from '@/views/PostView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: "home",
      component: HomeView,
    },
    {
      path: '/about',
      name: "About",
      component: AboutView,
    },
    {
      path: '/projects',
      name: "projects",
      component: ProjectsView,
    },
    {
      path: '/blog',
      name: "blog",
      component: BlogView,
    },
    {
      path: '/blog/:slug',
      name: "post",
      component: PostView,
    },

  ],
})

export default router
