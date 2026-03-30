<template>
    <div class="header">
        <h1>{{ title }}</h1>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    title:String
}>()
</script>

<style scoped>

.header{
    background-color: black;
    color: bisque;
    padding: 1rem;
    text-align: center;
    border-bottom: dotted 3px white;
    width: 100%;
}
</style>
