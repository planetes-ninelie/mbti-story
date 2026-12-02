import { createRouter, createWebHashHistory } from 'vue-router'
import { characters } from '@/views/story/data/characters'

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      meta: { story: true },
      component: () => import('@/views/story/selection.vue'),
    },
    {
      path: '/play/:characterId',
      name: 'story-play',
      meta: { story: true },
      component: () => import('@/views/story/play.vue'),
      props: (route) => ({
        player: characters.find(
          (character) => character.id === route.params.characterId,
        ),
      }),
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('@/views/settings/index.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/not-found/index.vue'),
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach((to) => {
  if (
    to.name === 'story-play' &&
    !characters.some((character) => character.id === to.params.characterId)
  ) {
    return { name: 'home', replace: true }
  }
})
