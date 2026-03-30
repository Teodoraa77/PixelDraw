<template>
  <div class="login-container">
    <h1>Prijava</h1>

    <!-- Greška pri prijavi -->
    <div v-if="errorMessage" class="error-message">
      <p>{{ errorMessage }}</p>
    </div>

    <form @submit.prevent="login">
      <!-- Korisničko ime -->
      <div class="form-group">
        <label for="username">Korisničko ime:</label>
        <input
          type="text"
          id="username"
          v-model="username"
          :class="{'input-error': errors.username}"
          placeholder="Unesite korisničko ime"
        />
        <span v-if="errors.username" class="error-text">{{ errors.username }}</span>
      </div>

      <!-- Lozinka -->
      <div class="form-group">
        <label for="password">Lozinka:</label>
        <input
          type="password"
          id="password"
          v-model="password"
          :class="{'input-error': errors.password}"
          placeholder="Unesite lozinku"
        />
        <span v-if="errors.password" class="error-text">{{ errors.password }}</span>
      </div>

      <!-- Dugme za prijavu -->
      <button type="submit" :disabled="isSubmitting">Prijavi se</button>
    </form>

    <p>Nemate nalog? <router-link to="/register">Registrujte se ovde</router-link></p>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/authstore'; // Importuj authStore

export default {
  data() {
    return {
      username: '',
      password: '',
      errors: {
        username: '',
        password: '',
      },
      errorMessage: '',
      isSubmitting: false,
    };
  },
  methods: {
    async login() {
      // Reset grešaka
      this.errors.username = '';
      this.errors.password = '';
      this.errorMessage = '';

      // Validacija
      if (!this.username || this.username.length < 2 || this.username.length > 32) {
        this.errors.username = 'Korisničko ime mora biti između 2 i 32 karaktera.';
      }

      if (!this.password || this.password.length < 8 || this.password.length > 128) {
        this.errors.password = 'Lozinka mora biti između 8 i 128 karaktera.';
      }

      // Ako postoje greške, ne šaljemo zahtev
      if (this.errors.username || this.errors.password) {
        return;
      }

      this.isSubmitting = true;

      try {
        const response = await fetch('https://raf-pixeldraw.aarsen.me/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ username: this.username, password: this.password }),
        });

        const data = await response.json();

        // Logovanje odgovora za debagovanje
        console.log("Response Data:", data);
        console.log("Response Status:", response.status);

        if (!response.ok) {
          if (data.code === 'INCORRECT_CREDENTIALS') {
            this.errorMessage = 'Pogrešno korisničko ime ili lozinka.';
          } else {
            this.errorMessage = 'Došlo je do greške prilikom prijave.';
          }
        } else {
          // Ako je prijava uspešna, postavi korisničke podatke u authStore
          const authStore = useAuthStore();
          // Prosleđivanje podataka u store kao objekat
          authStore.setUserData({
            token: data.token,
            user_id: data.user_id,
            username: data.username,
          });
          this.$router.push('/draw'); // Redirektuj korisnika na /draw
        }
      } catch (error) {
        this.errorMessage = 'Greška prilikom prijave. Pokušajte ponovo.';
        console.error("Login Error:", error);
      } finally {
        this.isSubmitting = false;
      }
    },
  },
};
</script>

<style scoped>
/* Generalni stilovi za svetlo plavu temu */
body {
  font-family: 'Arial', sans-serif;
  background-color: #e9f3d3; /* Svetlo zelena pozadina */
  margin: 0;
  padding: 0;
}

.login-container {
  width: 100%;
  max-width: 400px;
  margin: 80px auto;
  padding: 20px;
  border-radius: 8px;
  background-color: #ffffff; /* Bela pozadina forme */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

h1 {
  text-align: center;
  color: #a4b006; /* Žuta boja za naslov */
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 15px;
}

input {
  width: 100%;
  padding: 12px;
  border: 2px solid #ccc;
  border-radius: 6px;
  margin-top: 5px;
  font-size: 14px;
  box-sizing: border-box;
}

.input-error {
  border-color: red;
}

.error-text {
  color: red;
  font-size: 12px;
}

button {
  width: 100%;
  padding: 12px;
  background-color: #a4b006; /* Žuta boja za dugme */
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
}

button:disabled {
  background-color: #ccc;
}

p {
  text-align: center;
}

p a {
  color: #a4b006; /* Žuta boja za linkove */
  text-decoration: none;
}

p a:hover {
  text-decoration: underline;
}

.error-message {
  color: red;
  text-align: center;
  margin-bottom: 10px;
}
</style>
