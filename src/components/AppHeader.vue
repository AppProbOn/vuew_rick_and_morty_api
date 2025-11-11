<template>
  <header class="app-header">
    <div class="header-content">
      <nav class="navigation">
        <router-link to="/" class="nav-link" active-class="active">
          Characters
        </router-link>
        <router-link to="/favorites" class="nav-link" active-class="active">
          Favourites
        </router-link>
      </nav>
      <div class="favorites-counter" v-if="favoritesCount > 0">
        <span class="heart-icon">♥</span>
        <span class="favorites-count">{{ favoritesCount }}</span>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useFavoritesStore } from '@/stores/favorites'

const favoritesStore = useFavoritesStore()
const favoritesCount = computed(() => favoritesStore.favorites.length)
</script>

<style scoped>
.app-header {
  background-color: #4a4a4a;
  margin-bottom: 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navigation {
  display: flex;
  gap: 24px;
  align-items: center;
}

.nav-link {
  position: relative;
  padding: 10px 16px;
  text-decoration: none;
  color: white;
  font-weight: 500;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link:hover {
  color: #ccc;
}

.nav-link.active {
  color: white;
  font-weight: 600;
}

.favorites-counter {
  display: flex;
  align-items: center;
  gap: 4px;
  color: white;
}

.heart-icon {
  font-size: 16px;
  color: #ff6b6b;
}

.favorites-count {
  font-size: 14px;
  font-weight: 500;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 16px;
  }

  .logo h1 {
    font-size: 20px;
  }

  .navigation {
    width: 100%;
    justify-content: center;
  }

  .nav-link {
    font-size: 14px;
    padding: 8px 12px;
  }
}
</style>

