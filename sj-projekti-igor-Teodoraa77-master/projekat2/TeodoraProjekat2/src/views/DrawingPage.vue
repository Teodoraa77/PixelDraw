<template>
    <div class="drawing-page">
      <h1>{{ drawing.name }}</h1>
      <p>Autor: {{ drawing.author.username }}</p>
      <p>Datum: {{ formatDate(drawing.created_at) }}</p>
      <div class="picture-grid" :style="calculateGridStyle(drawing.picture_data.length, drawing.canvas_size)">
        <div v-for="(row, rowIndex) in drawing.picture_data" :key="rowIndex" class="picture-row">
          <div v-for="(color, colIndex) in row" :key="colIndex" class="grid-cell" :style="{ backgroundColor: color, border: '1px solid #000' }"></div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { ref, onMounted } from 'vue';
  import { useRoute } from 'vue-router';
  import { useAuthStore } from '@/stores/authstore';
  
  export default {
    setup() {
      const authStore = useAuthStore();
      const route = useRoute();
      const drawing = ref(null);
  
      const fetchDrawing = async () => {
        const drawingId = route.params.id;
        try {
          const response = await fetch(`https://raf-pixeldraw.aarsen.me/api/pictures/${drawingId}`, {
            headers: {
              Authorization: `Bearer ${authStore.token}`,
            },
          });
          drawing.value = await response.json();
        } catch (error) {
          console.error("Greška pri učitavanju crteža:", error);
        }
      };
  
      onMounted(fetchDrawing);
  
      const calculateGridStyle = (dataLength, canvasSize) => {
        const gridSize = dataLength; // Approximate square grid
        const tileSize = 100 / gridSize;
        const heightSize = canvasSize / gridSize;
        return {
          display: 'grid',
          gridTemplateColumns: `repeat(${gridSize}, ${tileSize}%)`,
          gridTemplateRows: `repeat(${gridSize}, ${tileSize}%)`,
          gap: '1px',
          width: `${canvasSize}px`,
          height: `${heightSize}px`, // Adjust the height according to the canvas size
        };
      };
  
      const formatDate = (date) => new Date(date).toLocaleDateString();
  
      return {
        drawing,
        calculateGridStyle,
        formatDate,
      };
    },
  };
  </script>
  
  <style scoped>
  .drawing-page {
    padding: 2rem;
    background-color: #f4f6f8;
  }
  
  h1 {
    font-size: 2rem;
    color: #333;
  }
  
  p {
    font-size: 1.1rem;
    color: #666;
  }
  
  .picture-grid {
    margin-top: 20px;
    display: grid;
    gap: 1px;
  }
  </style>
  