import { defineStore } from 'pinia';
import axios from 'axios';
import { useAuthStore } from './authStore'; // Uvozimo auth store za autentifikaciju

// Kreiranje store-a za crteže
export const useDrawingStore = defineStore('drawing', {
  state: () => ({
    pictures: [],
  }),

  actions: {
    // Funkcija za kreiranje novog crteža
    async createPicture(pictureData) {
      const authStore = useAuthStore();
      if (!authStore.isAuthenticated) {
        throw new Error('Korisnik nije ulogovan.');
      }

      try {
        const response = await axios.post(
          'https://raf-pixeldraw.aarsen.me/api/pictures/',
          pictureData,
          {
            headers: {
              Authorization: `Bearer ${authStore.token}`, // Autorizacija sa Bearer tokenom
            },
          }
        );

        // Ako je crtež uspešno sačuvan, dodaj ga u lokalni niz
        this.pictures.push({
          picture_id: response.data.picture_id,
          name: pictureData.name,
          picture_data: pictureData.picture_data,
        });

        return response.data.picture_id;
      } catch (error) {
        console.error('Greška pri čuvanju crteža:', error);
        throw error;
      }
    },

    // Funkcija za učitavanje svih slika korisnika
    async fetchPictures() {
      const authStore = useAuthStore();
      if (!authStore.isAuthenticated) {
        throw new Error('Korisnik nije ulogovan.');
      }

      try {
        const response = await axios.get(
          'https://raf-pixeldraw.aarsen.me/api/pictures/',
          {
            headers: {
              Authorization: `Bearer ${authStore.token}`,
            },
          }
        );

        this.pictures = response.data.pictures;
      } catch (error) {
        console.error('Greška pri učitavanju slika:', error);
        throw error;
      }
    },

    // Funkcija za učitavanje jednog crteža
    async fetchPicture(pictureId) {
      try {
        const response = await axios.get(
          `https://raf-pixeldraw.aarsen.me/api/pictures/${pictureId}`
        );
        return response.data.picture;
      } catch (error) {
        console.error('Greška pri učitavanju slike:', error);
        throw error;
      }
    },

    // Funkcija za brisanje crteža
    async deletePicture(pictureId) {
      const authStore = useAuthStore();
      if (!authStore.isAuthenticated) {
        throw new Error('Korisnik nije ulogovan.');
      }

      try {
        await axios.delete(
          `https://raf-pixeldraw.aarsen.me/api/pictures/${pictureId}`,
          {
            headers: {
              Authorization: `Bearer ${authStore.token}`,
            },
          }
        );

        // Uklanjanje slike iz lokalnog niza
        this.pictures = this.pictures.filter(picture => picture.picture_id !== pictureId);
      } catch (error) {
        console.error('Greška pri brisanju slike:', error);
        throw error;
      }
    },
  },
});
