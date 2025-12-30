<template>
  <q-layout view="lHh Lpr lFf" class="bg-dark text-white">
    <q-header class="bg-transparent text-white q-py-md" :class="{ 'bg-glass': scrolled }">
      <q-toolbar class="container">
        <q-btn flat no-caps no-wrap class="q-mr-sm" to="/">
          <q-icon name="dashboard" color="secondary" size="28px" />
          <q-toolbar-title shrink class="text-weight-bold font-orbitron q-ml-sm">
            SASHEN <span class="text-secondary">CMS</span>
          </q-toolbar-title>
        </q-btn>

        <q-space />

        <div class="gt-sm">
          <q-btn flat no-caps label="Home" class="q-mr-sm" />
          <q-btn flat no-caps label="Features" class="q-mr-sm" />
          <q-btn flat no-caps label="Pricing" class="q-mr-sm" />
          <q-btn flat no-caps label="Contact" class="q-mr-sm" />
        </div>

        <q-btn unelevated color="secondary" text-color="white" label="Get Started" no-caps class="q-px-lg q-ml-md rounded-borders" />
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer class="bg-black text-grey-5 q-py-xl">
      <div class="container row q-col-gutter-xl">
        <div class="col-12 col-md-4">
          <div class="text-h6 text-white q-mb-md font-orbitron">SASHEN <span class="text-secondary">CMS</span></div>
          <p>The ultimate customer management solution for modern businesses. Streamline your workflow and boost productivity.</p>
        </div>
        <div class="col-6 col-md-2">
          <div class="text-white q-mb-sm text-weight-bold">Product</div>
          <div class="column q-gutter-y-sm">
            <a href="#" class="footer-link">Features</a>
            <a href="#" class="footer-link">Pricing</a>
            <a href="#" class="footer-link">Integrations</a>
          </div>
        </div>
         <div class="col-6 col-md-2">
          <div class="text-white q-mb-sm text-weight-bold">Company</div>
          <div class="column q-gutter-y-sm">
            <a href="#" class="footer-link">About Us</a>
            <a href="#" class="footer-link">Careers</a>
            <a href="#" class="footer-link">Contact</a>
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="text-white q-mb-sm text-weight-bold">Subscribe</div>
          <q-input dark dense outlined placeholder="Email address" color="secondary">
            <template v-slot:append>
              <q-btn round dense flat icon="send" color="secondary" />
            </template>
          </q-input>
        </div>
      </div>
      <div class="text-center q-mt-xl q-pt-md border-top">
        &copy; 2025 Sashen CMS. All rights reserved.
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)

const handleScroll = () => {
  scrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style lang="scss">
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
}

.bg-glass {
  background: $glass-black;
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.font-orbitron {
  font-family: 'Orbitron', sans-serif; // Make sure to load this font or fallback
}

.footer-link {
  color: inherit;
  text-decoration: none;
  transition: color 0.3s;
  &:hover {
    color: $secondary;
  }
}

.border-top {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
</style>
