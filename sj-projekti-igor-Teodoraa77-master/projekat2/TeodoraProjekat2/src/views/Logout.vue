<template>
  <div class="logout-container">
    <h1>Odjava</h1>
    <p>Uspešno ste se odjavili.</p>
    <router-link to="/login" class="login-link">Prijavite se ponovo</router-link>
  </div>
</template>

<script>
import { useAuthStore } from "@/stores/authstore";

export default {
  created() {
    const authStore = useAuthStore();
    authStore.clearUserData(); // Očisti podatke o korisniku
  },
};
</script>

<style scoped>
.logout-container {
  width: 100%;
  max-width: 400px;
  margin: 100px auto;
  padding: 20px;
  border-radius: 8px;
  background-color: #e9f3d3; /* Svetlo zelena pozadina */
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
}

h1 {
  color: #a4b006; /* Žuta boja za naslov */
  margin-bottom: 15px;
}

p {
  font-size: 16px;
  color: #333333;
  margin-bottom: 20px;
}

.login-link {
  display: inline-block;
  padding: 10px 20px;
  background-color: #a4b006; /* Žuta boja za dugme */
  color: white;
  text-decoration: none;
  border-radius: 5px;
  font-size: 16px;
  transition: background-color 0.3s;
}

.login-link:hover {
  background-color: #8c9a04; /* Tamnija žuta za hover efekat */
}
</style>
