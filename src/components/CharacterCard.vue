<template>
  <div class="character-card" @click="goToDetail">
    <div class="character-image">
      <img :src="character.image" :alt="character.name" />
    </div>
    <div class="character-info">
      <h3 class="character-name">{{ character.name }}</h3>
      <p class="character-species-status">{{ character.species }} - {{ character.status }}</p>
      <button
        class="favorite-btn"
        :class="{ active: isFav }"
        @click.stop="toggleFavorite"
      >
        <span v-if="isFav">Remove from Favourites</span>
        <span v-else>Add to Favourites</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'

const props = defineProps({
  character: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const favStore = useFavoritesStore()
const isFav = ref(false)

function checkFavorite() {
  isFav.value = favStore.isFavorite(props.character.id)
}

function toggleFavorite() {
  favStore.toggleFavorite(props.character)
  checkFavorite()
}

function goToDetail() {
  const id = props.character.id
  router.push('/character/' + id)
}

onMounted(() => {
  checkFavorite()
})

watch(() => favStore.favorites, () => {
  checkFavorite()
}, { deep: true })
</script>

<style scoped>
.character-card {
  background-color: white;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}

.character-card:hover {
  transform: translateY(-8px) scale(1.02) rotate(1deg);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.character-image {
  width: 100%;
  height: 200px;
  background: #f0f0f0;
  overflow: hidden;
}

.character-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.character-info {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.character-name {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
}

.character-species-status {
  margin: 0;
  font-size: 14px;
  color: #666;
}

.favorite-btn {
  padding: 8px 16px;
  background-color: #000;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  width: 100%;
}

.favorite-btn:hover {
  background-color: #333;
}

.favorite-btn.active {
  background-color: #000;
}
</style>

