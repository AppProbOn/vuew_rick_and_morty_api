import { createRouter, createWebHistory } from 'vue-router'
import CharacterList from '@/pages/CharacterList.vue'
import CharacterDetail from '@/pages/CharacterDetail.vue'
import FavoritesList from '@/pages/FavoritesList.vue'

const routes = [
  {
    path: '/',
    name: 'CharacterList',
    component: CharacterList
  },
  {
    path: '/character/:id',
    name: 'CharacterDetail',
    component: CharacterDetail,
    props: true
  },
  {
    path: '/favorites',
    name: 'FavoritesList',
    component: FavoritesList
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

