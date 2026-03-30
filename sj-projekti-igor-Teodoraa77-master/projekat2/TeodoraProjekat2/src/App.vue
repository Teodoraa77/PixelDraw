<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authstore';


const authStore = useAuthStore();





</script>

<template>
  <div id="app">
    <nav class="navbar">
      <router-link class="navbar-brand" to="/">Pixel Art App</router-link>
      <div class="navbar-links">
        <ul class="navbar-nav">
          <li class="nav-item">
            <router-link class="nav-link" to="/">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/gallery">Gallery</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/draw">Drawing</router-link>
          </li>
          <li v-if="!authStore.isAuthenticated" class="nav-item">
            <router-link class="nav-link" to="/login">Login</router-link>
          </li>
          <li v-if="!authStore.isAuthenticated" class="nav-item">
            <router-link class="nav-link" to="/register">Register</router-link>
          </li>
          <li v-if="authStore.isAuthenticated" class="nav-item">
            <router-link class="nav-link" to="/logout">Logout</router-link>
          </li>
        </ul>
      </div>
    </nav>
    <router-view/>
  </div>
</template>

<style scoped>
body {
    padding-top: 70px; 
}

.navbar {
    background-color: #e5eb69; 
    color: white;
    padding: 1rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); 
}

.navbar-brand {
    font-size: 1.8rem; 
    font-weight: bold;
    color: white;
    text-decoration: none; 
}

.navbar-links {
    display: flex;
}

.navbar-nav {
    display: flex;
    list-style: none;
    padding: 0;
    margin: 0;
}

.nav-item {
    margin: 0 15px; 
}

.nav-link {
    color: white;
    text-decoration: none;
    padding: 0.5rem 1rem; 
    border-radius: 5px; 
    transition: background-color 0.3s, transform 0.2s; 
}

.nav-link:hover {
    background-color: rgba(255, 255, 255, 0.2); 
    transform: scale(1.05); 
}
</style>
