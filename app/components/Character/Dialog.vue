<template>
  <v-dialog
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
    max-width="400"
    width="80%"
  >
    <v-card class="character-dialog">
      <div class="character-dialog__header">
        <v-card-title class="character-dialog__name">
          {{ character?.name }}
        </v-card-title>

        <v-card-subtitle class="character-dialog__status">
          <span
            class="status-dot"
            :class="`status-dot--${character?.status?.toLowerCase()}`"
          ></span>
          {{ character?.status }} - {{ character?.species }}
        </v-card-subtitle>
      </div>

      <v-img
        :src="character?.image ?? undefined"
        height="150px"
        cover
        position="center 40%"
        class="character-dialog__image"
      ></v-img>

      <v-divider class="my-2"></v-divider>

      <v-card-text class="character-dialog__details">
        <div class="detail-row">
          <span class="detail-label">Género</span>
          <span class="detail-value">{{ character?.gender }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Origen</span>
          <span class="detail-value">{{ character?.origin?.name }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Visto por última vez</span>
          <span class="detail-value">{{ character?.location?.name }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Especie</span>
          <span class="detail-value">{{ character?.species }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Episodios</span>
          <span class="detail-value">{{ character?.episode?.length }}</span>
        </div>
      </v-card-text>

      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn
          class="character-dialog__close-button"
          text="Cerrar"
          variant="tonal"
          @click="emit('update:modelValue', false)"
        />
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import type { Character } from "~/types/rickAndMorty/character";

defineProps<{
  modelValue: boolean;
  character: Character | null;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void;
}>();
</script>

<style scoped lang="scss">
@use "~/styles/typography";
.character-dialog {
  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 16px;
  }

  &__name {
    @extend %text-base;
    font-size: 1.6rem;
    font-weight: bold;
    padding: 0;
    margin: 0;
  }

  &__status {
    font-size: 1.4rem;
    padding: 0;
    margin: 0;
  }

  &__details {
    .detail-row {
      display: flex;
      justify-content: space-between;
      padding: 4px 0;
    }

    .detail-label {
      opacity: 0.7;
      text-align: left;
    }

    .detail-value {
      font-weight: 500;
      text-align: right;
    }
  }

  &__close-button {
    font-size: 1.6rem;
  }
}

.status-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 4px;

  &--alive {
    background-color: #00e676;
  }

  &--dead {
    background-color: #ff5252;
  }

  &--unknown {
    background-color: #9e9e9e;
  }
}
</style>
