<template>
  <div class="home">
    <header class="header">
      <h1>Uđite u svet Pixel Arta</h1>
      <p class="subtitle">Kreirajte, delite i inspirišite se!</p>
      <div class="button-container">
        <router-link class="btn btn-primary" to="/register">
          <span class="icon">✍️</span> Registrujte se
        </router-link>
        <router-link class="btn btn-secondary" to="/login">
          <span class="icon">🔒</span> Prijavite se
        </router-link>
      </div>
    </header>
    <section class="gallery-preview">
      <h2>Naša Galerija</h2>
      <p>Inspirirajte se najnovijim radovima:</p>
      <div class="gallery">
        <div class="gallery-item">Slika 1</div>
        <div class="gallery-item">Slika 2</div>
        <div class="gallery-item">Slika 3</div>
        <div class="gallery-item">Slika 4</div>
        <div class="gallery-item">Slika 5</div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Ovdje možete dodati dodatne funkcionalnosti ako su potrebne
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;700&display=swap');

.home {
    font-family: 'Roboto', sans-serif;
    text-align: center;
    padding: 3rem;
    background-color: #e9f3d3; /* Tamna pozadina */
    color: #edf2f4; /* Svetla boja teksta */
    min-height: 100vh;
}

.header {
    margin-bottom: 3rem;
}

h1 {
    font-size: 2.8rem;
    color: #ffffff;
}

.subtitle {
    font-size: 1.5rem;
    color: #d7e05a;
    margin: 0.5rem 0 2rem;
}

.button-container {
    margin: 1rem 0;
}

.btn {
    display: inline-block;
    margin: 0.5rem;
    padding: 0.75rem 2rem;
    border-radius: 8px;
    text-decoration: none;
    font-weight: 600;
    transition: background-color 0.3s, transform 0.2s;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    position: relative;
}

.btn .icon {
    margin-right: 0.5rem; /* Razmak između ikone i teksta */
}

.btn-primary {
    background-color: #a4b006;
    color: white;
}

.btn-secondary {
    background-color: #a4b006;
    color: white;
}

.btn:hover {
    transform: translateY(-3px);
}

.gallery-preview {
    margin-top: 3rem;
}

h2 {
    font-size: 2.4rem;
    color: #fcfbfb;
    margin: 1.5rem 0;
}

.gallery {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1.5rem;
}

.gallery-item {
    height: 180px; /* Veća visina za kartice */
    background-color: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.3rem;
    color: #9bc83b;
    transition: transform 0.3s, box-shadow 0.3s;
    overflow: hidden; /* Sprečava preklapanje sadržaja */
}

.gallery-item:hover {
    transform: scale(1.05);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
}
</style>
