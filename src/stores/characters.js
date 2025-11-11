import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useCharacters } from '@/composables/useCharacters'

export const useCharactersStore = defineStore('characters', () => {
  const characters = ref([])
  const currentPage = ref(1)
  const totalPages = ref(0)
  const totalCount = ref(0)
  const filters = ref({
    name: '',
    status: '',
    species: '',
    gender: ''
  })
  
  const { loading, error, fetchCharacters } = useCharacters()


  const loadCharacters = async (page = 1, newFilters = null) => {
    try {
      if (newFilters !== null) {
        filters.value = { ...filters.value, ...newFilters }
      }
      
      const response = await fetchCharacters(page, filters.value)
      
      if (response && response.info) {
        characters.value = response.results || []
        currentPage.value = page
        totalPages.value = response.info.pages
        totalCount.value = response.info.count
      } else {
        characters.value = []
        currentPage.value = 1
        totalPages.value = 0
        totalCount.value = 0
      }
    } catch (err) {
      console.error('Error:', err)
      characters.value = []
    }
  }

  const applyFilters = async (newFilters) => {
    await loadCharacters(1, newFilters)
  }

  const clearFilters = async () => {
    filters.value = {
      name: '',
      status: '',
      species: '',
      gender: ''
    }
    await loadCharacters(1)
  }

  const goToPage = async (page) => {
    if (page >= 1 && page <= totalPages.value) {
      await loadCharacters(page)
    }
  }

  return {
    characters: characters,
    currentPage,
    totalPages,
    totalCount,
    filters,
    loading,
    error,
    loadCharacters,
    applyFilters,
    clearFilters,
    goToPage
  }
})

