// src/types/task.ts

// Definišemo interfejs za objekat zadatka
export default interface Task {
    id: number;     // Jedinstveni identifikator zadatka
    title: string;  // Naslov zadatka
    done: boolean;  // Status da li je zadatak završen
    fav: boolean;   // Status da li je zadatak označen kao omiljen
}
