import { defineStore } from 'pinia';

// Kreiranje store-a za autentifikaciju
export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null, // Ako postoji token u localStorage, učitaj ga
    user_id: null,
    username: null,
  }),
  actions: {
    // Postavljanje podataka o korisniku
    setUserData(userData) {
      this.token = userData.token;
      this.user_id = userData.user_id;
      this.username = userData.username;
      localStorage.setItem('token', userData.token); // Sačuvaj token u localStorage
    },
    // Brisanje podataka o korisniku
    clearUserData() {
      this.token = null;
      this.user_id = null;
      this.username = null;
      localStorage.removeItem('token'); // Ukloni token iz localStorage
    },
  },
  getters: {
    // Getter za proveru da li je korisnik ulogovan
    isAuthenticated() {
      return !!this.token;
    },
  },
});
