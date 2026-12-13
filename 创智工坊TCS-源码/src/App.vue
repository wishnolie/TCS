<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'

const route = useRoute()
const layout = computed(() => route.meta.layout || 'site')
</script>

<template>
  <div class="app">
    <template v-if="layout === 'site'">
      <SiteHeader />
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
      <SiteFooter />
    </template>
    <router-view v-else />
  </div>
</template>

<style>
.app { min-height: 100vh; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
