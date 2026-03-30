<template>
  <div class="gallery">
    <h1>Galerija</h1>
    <p v-if="isLoading">Učitavanje crteža...</p>
    <p v-if="!isLoading && drawings.length === 0">Nema dostupnih crteža.</p>
    <div v-if="!isLoading && drawings.length > 0" class="drawings">
      <div v-for="drawing in drawings" :key="drawing.picture_id" class="drawing">
        <div v-if="drawing.picture_data" class="picture-grid" :style="calculateGridStyle(drawing.picture_data.length, drawing.canvas_size)">
          <div v-for="(row, rowIndex) in drawing.picture_data" :key="rowIndex" class="picture-row">
            <div v-for="(color, colIndex) in row" :key="colIndex" class="grid-cell" :style="{ backgroundColor: color, border: '1px solid #000' }"></div>
          </div>
        </div>
        <h2>{{ drawing.name }}</h2>
        <p>
          Autor:
          <span @click="filterByAuthor(drawing.author.user_id)">
            {{ drawing.author.username }}
          </span>
        </p>
        <p>Datum: {{ formatDate(drawing.created_at) }}</p>
        <div v-if="drawing.author.user_id === authStore.userId">
          <button @click="editDrawing(drawing)">Izmeni</button>
          <button @click="confirmDelete(drawing.picture_id)">Obriši</button>
        </div>
      </div>
    </div>
    <div v-if="totalPages > 1" class="pagination">
      <button @click="changePage(currentPage - 1)" :disabled="currentPage === 1">Prethodna</button>
      <span>Stranica {{ currentPage }} od {{ totalPages }}</span>
      <button @click="changePage(currentPage + 1)" :disabled="currentPage === totalPages">Sledeća</button>
    </div>
    <div v-if="showConfirmDelete" class="confirm-delete">
      <div>
        <p>Da li ste sigurni da želite da obrišete crtež?</p>
        <button @click="deleteDrawing(deleteId)">Potvrdi</button>
        <button @click="cancelDelete">Odustani</button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from "vue";
import { useAuthStore } from "@/stores/authstore";

export default {
  setup() {
    const authStore = useAuthStore();
    const drawings = ref([]);
    const isLoading = ref(true);
    const currentPage = ref(1);
    const pageSize = 10;
    const totalItems = ref(0);
    const totalPages = computed(() => Math.ceil(totalItems.value / pageSize));
    const showConfirmDelete = ref(false);
    const deleteId = ref(null);

    const fetchDrawings = async () => {
      isLoading.value = true;
      try {
        const response = await fetch(
          `https://raf-pixeldraw.aarsen.me/api/pictures?limit=${pageSize}&page=${currentPage.value}`,
          {
            headers: {
              Authorization: `Bearer ${authStore.token}`,
            },
          }
        );
        const data = await response.json();
        drawings.value = data.pictures;
        totalItems.value = data.total;
      } catch (error) {
        console.error("Greška prilikom učitavanja crteža:", error);
      } finally {
        isLoading.value = false;
      }
    };

    const calculateGridStyle = (dataLength, canvasSize) => {
      const gridSize = dataLength; // Approximate square grid
      const tileSize = 100 / gridSize;
      const heightSize = canvasSize / gridSize;
      return {
        display: "grid",
        gridTemplateColumns: `repeat(${gridSize}, ${tileSize}%)`,
        gridTemplateRows: `repeat(${gridSize}, ${tileSize}%)`,
        gap: "1px",
        width: `${canvasSize}px`,
        height: `${heightSize}px`, // Adjust the height according to the canvas size
      };
    };

    const changePage = (page) => {
      if (page > 0 && page <= totalPages.value) {
        currentPage.value = page;
        fetchDrawings();
      }
    };

    const filterByAuthor = (authorId) => {
      window.location.href = `/gallery?author=${authorId}`;
    };

    const formatDate = (date) => new Date(date).toLocaleDateString();

    const editDrawing = (drawing) => {
      console.log("Izmena crteža:", drawing);
    };

    const confirmDelete = (id) => {
      showConfirmDelete.value = true;
      deleteId.value = id;
    };

    const cancelDelete = () => {
      showConfirmDelete.value = false;
      deleteId.value = null;
    };

    const deleteDrawing = async (id) => {
      try {
        await fetch(`https://raf-pixeldraw.aarsen.me/api/pictures/${id}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${authStore.token}`,
          },
        });
        drawings.value = drawings.value.filter((drawing) => drawing.picture_id !== id);
      } catch (error) {
        console.error("Greška prilikom brisanja crteža:", error);
      } finally {
        cancelDelete();
      }
    };

    onMounted(fetchDrawings);

    return {
      drawings,
      isLoading,
      currentPage,
      totalPages,
      changePage,
      formatDate,
      filterByAuthor,
      editDrawing,
      confirmDelete,
      cancelDelete,
      deleteDrawing,
      showConfirmDelete,
      deleteId,
      authStore,
      calculateGridStyle,
    };
  },
};
</script>

<style scoped>
.gallery {
  padding: 2rem;
  background-color: #f4f6f8;
}

h1 {
  text-align: center;
  font-size: 2rem;
  color: #333;
}

p {
  text-align: center;
  font-size: 1.1rem;
  color: #666;
}

.drawings {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.drawing {
  background-color: white;
  padding: 15px;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease-in-out;
}

.drawing:hover {
  transform: scale(1.05);
}

.picture-grid {
  margin: auto;
}

.grid-cell {
  width: 100%;
  height: 100%;
}

button {
  background-color: #f44336;
  color: white;
  border: none;
  padding: 5px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.3s;
  margin-right: 10px;
}

button:hover {
  background-color: #d32f2f;
}

button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.pagination {
  text-align: center;
  margin-top: 20px;
}

.pagination button {
  background-color: #bcd25c;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  margin: 0 5px;
  font-size: 1rem;
  transition: background-color 0.3s;
}

.pagination button:hover {
  background-color: #dff55f;
}

.pagination button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>








