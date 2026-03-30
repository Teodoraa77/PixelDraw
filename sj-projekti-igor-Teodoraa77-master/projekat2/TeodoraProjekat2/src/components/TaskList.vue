<template>
    <u1>
        <li class="task" v-for="item in items" :key="item.id" @click.self="toggle('done', item)">
            <p :class="{ done: item.done}">{{ item.title }}</p>
            <v-icon icon="mdi-heart" :class="{fav: item.fav}" @click="toggle('fav', item)" />
        </li>
    </u1>
</template>

<script setup lang="ts">
import Task from '@/types/task'
import { defineProps } from 'vue';
import TaskEvent from '@/types/taskEvent'
defineProps<{
    items:Task[]
}>()

const emit= defineEmits()

const toggle = (event: TaskEvent, item: Task) => {
    emit(event, item)
}

</script>
<style scoped>
.task {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0.5rem;
    margin: 0.5rem;
    width:40rem;
    border: solid 1px beige;
    border-radius: 5px;
    transition: transform .2s;

}

.task:hover {
    transform: scale(1.05);
}</style>
