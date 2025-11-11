
<template>
  <div class="rick-morty-loader">
      <div class="loading-text">
        <p class="main-text">Wubba Lubba Dub Dub!</p>
        <p class="sub-text">Loading..... ;)</p>
      </div>
    </div>

</template>

<!--<script setup>-->

<!--const props = defineProps({-->
<!--  message: {-->
<!--    type: String,-->
<!--    default: 'Loading ...'-->
<!--  }-->
<!--})-->

<!--</script>-->

<style scoped>

.loading-text {
  text-align: center;
  margin-top: 20px;
}

.main-text {
  font-size: 24px;
  font-weight: 800;
  color: #00d4ff;
  margin: 0 0 10px 0;
  animation: text-glow 2s ease-in-out infinite;
}

.sub-text {
  font-size: 16px;
  font-weight: 600;
  color: #ff00ff;
  text-shadow: 0 0 10px rgba(255, 0, 255, 0.5);
  margin: 0;
  animation: text-fade 2s ease-in-out infinite;
}





</style>

