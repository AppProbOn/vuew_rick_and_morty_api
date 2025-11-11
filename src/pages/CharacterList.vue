<template>
  <div class="character-list-container">
    <div class="filters-section">
      <div class="filter-by-species">
        <label>Filter by species</label>
        <div class="species-buttons">
          <button
            class="species-btn"
            :class="{ active: filters.species === '' }"
            @click="setSpecies('')"
          >
            All
          </button>
          <button
            class="species-btn"
            :class="{ active: filters.species === 'Human' }"
            @click="setSpecies('Human')"
          >
            Human
          </button>
          <button
            class="species-btn"
            :class="{ active: filters.species === 'Animal' }"
            @click="setSpecies('Animal')"
          >
            Animal
          </button>
          <button
            class="species-btn"
            :class="{ active: filters.species === 'Alien' }"
            @click="setSpecies('Alien')"
          >
            Alien
          </button>
        </div>
      </div>
      <div class="search-by-name">
        <label>Search by name</label>
        <div class="search-input-group">
          <input
            v-model="filters.name"
            type="text"
            placeholder="Search by name..."
            @keyup.enter="applyFilters"
          />
          <button class="search-btn" @click="applyFilters">Search</button>
        </div>
      </div>
    </div>

    <div v-if="store.loading">
      <RickMortyLoader message="Loading characters from the multiverse..." />
    </div>

    <div v-else-if="store.error" class="error-container">
      <p>Error: {{ store.error }}</p>
      <button @click="retry">Retry</button>
    </div>

    <div v-else-if="store.characters.length === 0" class="empty-container">
      <p>No characters found. Try adjusting your filters.</p>
    </div>

    <div v-else>
      <div class="characters-grid">
        <CharacterCard
          v-for="char in store.characters"
          :key="char.id"
          :character="char"
        />
      </div>

      <div class="pagination" v-if="store.totalPages > 1">
        <button
          @click="goToPage(store.currentPage - 1)"
          :disabled="store.currentPage === 1"
          class="pagination-btn prev-btn"
        >
          << Prev
        </button>
        <span class="page-info">Page {{ store.currentPage }} of {{ store.totalPages }}</span>
        <button
          @click="goToPage(store.currentPage + 1)"
          :disabled="store.currentPage === store.totalPages"
          class="pagination-btn next-btn"
        >
          Next >>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useCharactersStore } from '@/stores/characters'
import CharacterCard from '@/components/CharacterCard.vue'
import RickMortyLoader from '@/components/RickMortyLoader.vue'

const store = useCharactersStore()
const filters = ref({
  name: '',
  status: '',
  species: '',
  gender: ''
})

function setSpecies(species) {
  filters.value.species = species
  store.applyFilters(filters.value)
}

function applyFilters() {
  store.applyFilters(filters.value)
}

function goToPage(page) {
  store.goToPage(page)
}

function retry() {
  const page = store.currentPage
  if (page) {
    store.loadCharacters(page)
  } else {
    store.loadCharacters(1)
  }
}

onMounted(() => {
  store.loadCharacters(1)
})
</script>

<style scoped>
.character-list-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px;
}

.filters-section {
  padding: 24px;
  margin-bottom: 32px;
  display: flex;
  gap: 32px;
  align-items: flex-end;
}

.filter-by-species,
.search-by-name {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.filter-by-species label,
.search-by-name label {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.species-buttons {
  display: flex;
  gap: 8px;
}

.species-btn {
  padding: 8px 16px;
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  color: #333;
  cursor: pointer;
}

.species-btn:hover {
  background-color: #f0f0f0;
}

.species-btn.active {
  background-color: #000;
  color: white;
  border-color: #000;
}

.search-input-group {
  display: flex;
  gap: 8px;
}

.search-input-group input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  min-width: 200px;
}

.search-input-group input:focus {
  outline: none;
  border-color: #42b983;
}

.search-btn {
  padding: 8px 20px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.search-btn:hover {
  background-color: #35a372;
}

.characters-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
}

.error-container,
.empty-container {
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
  transition: background-color 0.2s;
}

.error-container button:hover {
  background-color: #35a372;
}

.pagination {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 16px;
  margin-top: 32px;
}

.pagination-btn {
  padding: 6px 12px;
  background: none;
  border: none;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  text-decoration: underline;
}

.pagination-btn:hover:not(:disabled) {
  color: #333;
}

.pagination-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
  text-decoration: none;
}

.page-info {
  font-size: 14px;
  color: #333;
}

@media (max-width: 768px) {
  .filters-grid {
    grid-template-columns: 1fr;
  }
  
  .characters-grid {
    grid-template-columns: 1fr;
  }
  
  .pagination {
    flex-direction: column;
  }
}
</style>

