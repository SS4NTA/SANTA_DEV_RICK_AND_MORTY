<template>
  <div>
    <CharacterList @open-dialog-character="handleOpenDialog" />
    <CharacterDialog v-model="isDialogOpen" :character="selectedCharacter" />
  </div>
</template>
<script setup lang="ts">
import type { Character } from "~/types/rickAndMorty/character";

const isDialogOpen = ref(false);
const selectedCharacter = ref<Character | null>(null);

const handleOpenDialog = (character: Character) => {
  selectedCharacter.value = character;
  isDialogOpen.value = true;
};
</script>
