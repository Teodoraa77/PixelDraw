<template>
  <div class="drawing-container">
    <h1>Nacrtajte</h1>
    <div class="controls">
      <input type="color" v-model="selectedColor" @input="changeColor" />
      <button @click="clearCanvas">Obriši</button>
      <input type="text" v-model="drawingName" placeholder="Ime crteža" />
      <button @click="saveDrawing">Sačuvaj Crtež</button>
      <button @click="toggleEraseMode">{{ eraseMode ? "Izađi iz gumice" : "Koristi gumicu" }}</button>
      <button @click="resizeCanvas">Promeni Veličinu Platna</button>
    </div>

    <canvas
      ref="canvas"
      class="drawing-canvas"
      @mousedown="startPosition"
      @mouseup="endPosition"
      @mousemove="draw"
    ></canvas>

    <div v-if="loadedPicture">
      <h2>Učitani crtež: {{ loadedPicture.name }}</h2>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      painting: false,
      ctx: null,
      selectedColor: "#ffffff", // Početna boja je bela
      tileSize: 20, // Početna veličina matrica
      eraseMode: false,
      drawingName: "",
      loadedPicture: null,
      pictures: [],
      canvasData: [], // Skladištimo podatke o bojama za svaku matricu
      maxTiles: 24, // Maksimalan broj matrica po širini i visini
    };
  },
  mounted() {
    const canvas = this.$refs.canvas;
    this.ctx = canvas.getContext("2d");
    canvas.width = this.maxTiles * this.tileSize; // Maksimalna širina platna
    canvas.height = this.maxTiles * this.tileSize; // Maksimalna visina platna
    this.initializeCanvasData();
    this.drawCanvas();
    this.loadPictures();
  },
  methods: {
    initializeCanvasData() {
      // Inicijalizujemo platno sa belim "pikselima"
      const rows = Math.min(Math.floor(this.ctx.canvas.height / this.tileSize), this.maxTiles);
      const cols = Math.min(Math.floor(this.ctx.canvas.width / this.tileSize), this.maxTiles);
      this.canvasData = Array.from({ length: rows }, () => Array(cols).fill("#ffffff"));
    },
    drawCanvas() {
      // Crtamo svaku matricu (piksel) sa crnim granicama između njih
      for (let y = 0; y < this.canvasData.length; y++) {
        for (let x = 0; x < this.canvasData[y].length; x++) {
          const color = this.canvasData[y][x];

          // Crtanje svake ćelije sa crnom ivicom
          this.ctx.fillStyle = color;
          this.ctx.fillRect(x * this.tileSize, y * this.tileSize, this.tileSize, this.tileSize);

          // Dodajemo crnu ivicu oko svakog kvadrata
          this.ctx.strokeStyle = "#000000"; // Crna boja za ivicu
          this.ctx.lineWidth = 1; // Širina linije za ivicu
          this.ctx.strokeRect(x * this.tileSize, y * this.tileSize, this.tileSize, this.tileSize);
        }
      }
    },
    changeColor() {
      this.ctx.fillStyle = this.selectedColor;
    },
    startPosition(e) {
      this.painting = true;
      this.draw(e);
    },
    endPosition() {
      this.painting = false;
      this.ctx.beginPath();
    },
    draw(e) {
      if (!this.painting) return;

      const rect = this.$refs.canvas.getBoundingClientRect();
      const x = Math.floor((e.clientX - rect.left) / this.tileSize);
      const y = Math.floor((e.clientY - rect.top) / this.tileSize);

      if (this.eraseMode) {
        this.canvasData[y][x] = "#ffffff"; // Ispisujemo belo (brisanje)
      } else {
        this.canvasData[y][x] = this.selectedColor; // Ispisujemo odabranu boju
      }

      this.drawCanvas(); // Ponovo crtaj platno sa novim podacima
    },
    clearCanvas() {
      this.initializeCanvasData(); // Vraćamo platno na početnu belu boju
      this.drawCanvas();
    },
    toggleEraseMode() {
      this.eraseMode = !this.eraseMode;
    },
    saveDrawing() {
      if (!this.drawingName) {
        alert("Ime crteža je obavezno!");
        return;
      }

      const pictureData = this.getCanvasData();

      const data = {
        name: this.drawingName,
        picture_data: pictureData,
      };

      const token = localStorage.getItem("token");

      fetch("https://raf-pixeldraw.aarsen.me/api/pictures/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.failed) {
            alert("Greška prilikom čuvanja crteža");
          } else {
            alert("Crtež je uspešno sačuvan");
            this.loadPictures();
          }
        });
    },
    getCanvasData() {
      return this.canvasData; // Vraćamo celu matricu sa podacima o bojama
    },
    loadPictures() {
      const token = localStorage.getItem("token");
      fetch("https://raf-pixeldraw.aarsen.me/api/pictures/", {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.failed) {
            alert("Greška pri učitavanju crteža.");
          } else {
            this.pictures = data.pictures;
          }
        });
    },
    loadPicture(pictureId) {
      fetch(`https://raf-pixeldraw.aarsen.me/api/pictures/${pictureId}`)
        .then((response) => response.json())
        .then((data) => {
          this.loadedPicture = data.picture;
          this.loadCanvasFromPicture(this.loadedPicture.picture_data);
        });
    },
    loadCanvasFromPicture(pictureData) {
      this.canvasData = pictureData;
      this.drawCanvas();
    },
    resizeCanvas() {
      const newSize = prompt("Unesite novu veličinu platna (1 do 24):");
      const newTileSize = parseInt(newSize);

      if (newTileSize >= 1 && newTileSize <= 24) {
        // Spremite prethodno stanje
        const previousCanvasData = [...this.canvasData]; 

        // Preračunajte novu veličinu
        this.tileSize = 20 * (24 / newTileSize); // Povećava veličinu matrica

        // Inicijalizujte novo platno
        this.initializeCanvasData();

        // Prenesite prethodne boje na novo platno
        for (let y = 0; y < Math.min(previousCanvasData.length, this.canvasData.length); y++) {
          for (let x = 0; x < Math.min(previousCanvasData[y].length, this.canvasData[y].length); x++) {
            this.canvasData[y][x] = previousCanvasData[y][x];
          }
        }

        // Ponovno nacrtajte platno sa novim dimenzijama
        this.drawCanvas();
      } else {
        alert("Veličina platna mora biti između 1 i 24.");
      }
    },
  },
};
</script>

<style scoped>
.drawing-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100vh;
  background-color: #e9f3d3;
  margin: 0;
}

.controls {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

input[type="color"] {
  height: 40px;
  margin-right: 10px;
}

input[type="text"] {
  height: 30px;
  margin-right: 10px;
}

button {
  margin-left: 10px;
  padding: 10px 15px;
  cursor: pointer;
}

button.clear-button {
  background-color: #cdd467;
}

.drawing-canvas {
  border: 1px solid #000;
}
</style>
