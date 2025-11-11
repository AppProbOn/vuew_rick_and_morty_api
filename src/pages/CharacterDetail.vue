<template>
  <div class="character-detail-container">
    <div v-if="loading">
      <RickMortyLoader message="Accessing character data from dimension C-137..." />
    </div>

    <div v-else-if="error" class="error-container">
      <p>Error: {{ error }}</p>
      <button @click="loadCharacter">Retry</button>
    </div>

    <div v-else-if="char" class="character-detail-card">
      <div class="character-details">
        <h1 class="character-name">{{ char.name }}</h1>
        <p class="character-species-status">{{ char.species }} - {{ char.status }}</p>
        <p class="character-location">
          <span class="label">Last known location:</span>
          <span class="value">{{ char.location.name }}</span>
        </p>
        <p class="character-episode">
          <span class="label">First seen in:</span>
          <span class="value">{{ firstEpisodeName || 'Loading...' }}</span>
        </p>
        <button
          class="favorite-btn"
          :class="{ active: isFav }"
          @click="toggleFavorite"
        >
          <span v-if="isFav">Remove from Favourites</span>
          <span v-else>Add to Favourites</span>
        </button>
      </div>
      <div class="character-image-section">
        <img :src="char.image" :alt="char.name" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCharacters } from '@/composables/useCharacters'
import { useFavoritesStore } from '@/stores/favorites'
import RickMortyLoader from '@/components/RickMortyLoader.vue'

const route = useRoute()
const useChars = useCharacters()
const loading = useChars.loading
const error = useChars.error
const fetchCharacterById = useChars.fetchCharacterById
const favStore = useFavoritesStore()

const char = ref(null)
const firstEpisodeName = ref('')
const isFav = ref(false)

function checkIfFavorite() {
  if (char.value) {
    isFav.value = favStore.isFavorite(char.value.id)
  }
}

async function loadCharacter() {
  try {
    const characterId = route.params.id
    const data = await fetchCharacterById(characterId)
    char.value = data
    
    checkIfFavorite()
    
    if (data.episode && data.episode.length > 0) {
      const firstEpisodeUrl = data.episode[0]
      try {
        const episodeResponse = await fetch(firstEpisodeUrl)
        if (episodeResponse.ok) {
          const episodeData = await episodeResponse.json()
          firstEpisodeName.value = episodeData.name
        } else {
          firstEpisodeName.value = 'Unknown'
        }
      } catch (err) {
        console.error('Error:', err)
        firstEpisodeName.value = 'Unknown'
      }
    }
  } catch (err) {
    console.error('Error:', err)
  }
}

function toggleFavorite() {
  if (char.value) {
    favStore.toggleFavorite(char.value)
    checkIfFavorite()
  }
}

onMounted(() => {
  loadCharacter()
})
</script>

<style scoped>
.character-detail-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px;
}

.character-detail-card {
  background-color: white;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: start;
}

.character-details {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.character-name {
  margin: 0;
  font-size: 32px;
  font-weight: 700;
  color: #1a1a1a;
}

.character-species-status {
  margin: 0;
  font-size: 18px;
  color: #666;
}

.character-location,
.character-episode {
  margin: 0;
  font-size: 16px;
  color: #333;
}

.character-location .label,
.character-episode .label {
  font-weight: 600;
}

.character-location .value,
.character-episode .value {
  margin-left: 8px;
}

.favorite-btn {
  padding: 12px 24px;
  background-color: #000;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  margin-top: 8px;
  width: fit-content;
}

.favorite-btn:hover {
  background-color: #333;
}

.favorite-btn.active {
  background-color: #000;
}

.character-image-section {
  width: 100%;
  aspect-ratio: 1;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.character-image-section img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.error-container {
  text-align: center;
  padding: 60px 20px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.error-container button {
  margin-top: 16px;
  padding: 10px 20px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.error-container button:hover {
  background-color: #35a372;
}

@media (max-width: 768px) {
  .character-detail-card {
    grid-template-columns: 1fr;
    padding: 24px;
  }

  .character-name {
    font-size: 24px;
  }

  .favorite-btn {
    width: 100%;
  }
}
</style>
