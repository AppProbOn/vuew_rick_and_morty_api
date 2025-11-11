<template>
  <div class="favorites-container">
    <div v-if="favorites.length === 0" class="empty-state">
      <p class="no-cards-message">no cards</p>
    </div>

<!--    <div class="empty-state">-->
<!--      <p class="no-cards-message">loading....</p>-->
<!--    </div>-->


    <div v-else class="characters-grid">
      <CharacterCard
        v-for="character in favorites"
        :key="character.id"
        :character="character"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useFavoritesStore } from '@/stores/favorites'
import CharacterCard from '@/components/CharacterCard.vue'

const favoritesStore = useFavoritesStore()

const favorites = computed(() => favoritesStore.favorites)
</script>

<style scoped>
.favorites-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px;
}

.characters-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.no-cards-message {
  font-size: 18px;
  color: #666;
  margin: 0;
}

@media (max-width: 768px) {
  .characters-grid {
    grid-template-columns: 1fr;
  }
}
</style>
