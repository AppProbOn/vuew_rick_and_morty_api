import { ref } from 'vue'

const BASE_URL = 'https://rickandmortyapi.com/api'

export function useCharacters() {
  const loading = ref(false)
  const error = ref(null)

  const fetchCharacters = async (page = 1, filters = {}) => {
    loading.value = true
    error.value = null
    
    try {
      const params = new URLSearchParams({ page: page.toString() })
      
      if (filters.name) params.append('name', filters.name)
      if (filters.status) params.append('status', filters.status)
      if (filters.species) params.append('species', filters.species)
      if (filters.gender) params.append('gender', filters.gender)
      
      const response = await fetch(`${BASE_URL}/character?${params}`)
      
      if (!response.ok) {
        if (response.status === 404) {
          return { info: null, results: [] }
        }
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      return data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching characters:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const fetchCharacterById = async (id) => {
    loading.value = true
    error.value = null
    
    try {
      const response = await fetch(`${BASE_URL}/character/${id}`)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      return data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching character:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    fetchCharacters,
    fetchCharacterById
  }
}

