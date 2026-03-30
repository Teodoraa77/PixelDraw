<template>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    
    <!-- Prikazuje Login i Register ako korisnik nije ulogovan -->
    <RouterLink v-if="!isLoggedIn" to="/login">Login</RouterLink>
    <RouterLink v-if="!isLoggedIn" to="/registar">Registar</RouterLink>
    
    <!-- Prikazuje Logout ako je korisnik ulogovan -->
    <RouterLink v-if="isLoggedIn" to="/logout" @click="logout">Logout</RouterLink>
    
    <RouterLink to="/galerija">Galerija</RouterLink>
    <RouterLink to="/crtaj">Crtanje</RouterLink>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { RouterLink } from 'vue-router';

// Provera da li je korisnik ulogovan
const isLoggedIn = ref(false);

// Provera statusa prilikom montiranja komponente
onMounted(() => {
  const token = localStorage.getItem('token');
  isLoggedIn.value = !!token; // Ako postoji token, korisnik je ulogovan
});

// Logout funkcionalnost
const logout = () => {
  localStorage.removeItem('token'); // Uklanjanje tokena sa localStorage
  isLoggedIn.value = false; // Ažuriraj stanje
  window.location.href = '/'; // Redirektuj na početnu stranicu
};
</script>

<style scoped>
nav {
  background-color: black;
  color: bisque;
  padding: 1rem;
  text-align: center;
  border-bottom: dotted 3px blanchedalmond;
  width: 100%;
  display: flex;
  justify-content: left;
}

a {
  color: white;
  text-decoration: none;
  margin-right: 1rem;
}

a:hover {
  text-decoration: underline;
}
</style>
