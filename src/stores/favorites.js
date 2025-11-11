import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref([])

  const loadFavorites = () => {
    const stored = localStorage.getItem('rickmorty-favorites')
    if (stored) {
      try {
        favorites.value = JSON.parse(stored)
      } catch (e) {
        console.error('Error loading favorites:', e)
        favorites.value = []
      }
    }
  }

  const saveFavorites = () => {
    localStorage.setItem('rickmorty-favorites', JSON.stringify(favorites.value))
  }

  loadFavorites()

  function isFavorite(characterId) {
    for (let i = 0; i < favorites.value.length; i++) {
      if (favorites.value[i].id === characterId) {
        return true
      }
    }
    return false
  }

  function addFavorite(character) {
    if (!isFavorite(character.id)) {
      favorites.value.push(character)
      saveFavorites()
    }
  }

  function removeFavorite(characterId) {
    const newFavorites = []
    for (let i = 0; i < favorites.value.length; i++) {
      if (favorites.value[i].id !== characterId) {
        newFavorites.push(favorites.value[i])
      }
    }
    favorites.value = newFavorites
    saveFavorites()
  }

  function toggleFavorite(character) {
    if (isFavorite(character.id)) {
      removeFavorite(character.id)
    } else {
      addFavorite(character)
    }
  }

  function clearFavorites() {
    favorites.value = []
    saveFavorites()
  }

  return {
    favorites: favorites,
    isFavorite,
    toggleFavorite,
    loadFavorites
  }
})

