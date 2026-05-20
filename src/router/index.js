import { createRouter, createWebHashHistory } from 'vue-router'

// Lazy-loaded views with defineAsyncComponent support
const HomeView = () => import('../views/HomeView.vue')
const PostDetail = () => import('../views/PostDetail.vue')
const NotFound = () => import('../views/NotFound.vue')

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Folio — All Posts' }
  },
  {
    path: '/post/:id',
    name: 'post-detail',
    component: PostDetail,
    meta: { title: 'Folio — Post' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFound,
    meta: { title: 'Folio — 404' }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title || 'Folio'
})

export default router
