<template>
  <v-container class="character" fluid>
    <v-card
      v-for="(character, index) in characters"
      :key="character?.id ?? index"
      class="character-card"
      max-width="800"
    >
      <v-img
        class="character-image"
        width="100%"
        height="300px"
        cover
        eager
        :src="character?.image ?? undefined"
      >
        <template v-slot:placeholder>
          <v-skeleton-loader
            class="character-skeleton"
            type="image"
            width="100%"
            height="300px"
          ></v-skeleton-loader>
        </template>
      </v-img>

      <v-card-title class="character-title">
        {{ character?.name }}
      </v-card-title>

      <v-card-subtitle class="character-subtitle">
        {{ character?.species }} - {{ character?.gender }}
      </v-card-subtitle>

      <v-card-actions>
        <v-btn
          class="character-button"
          text="Explorar"
          variant="flat"
          block
          @click="openDialog(character)"
        ></v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
  <div class="text-center">
    <v-pagination
      class="character-pagination"
      v-model="currentPage"
      :length="totalPages"
      :total-visible="totalVisiblePages"
    ></v-pagination>
  </div>
</template>
<script setup lang="ts">
import type { Character } from "~/types/rickAndMorty/character";

const characters = ref<Character[]>([]);
const currentPage = ref(1);
const totalPages = ref(1);
const { mobile } = useDisplay();
const totalVisiblePages = computed(() => (mobile.value ? 3 : 7));

const fetchCharacters = async () => {
  const data = await GqlGetCharacters({ page: currentPage.value });
  characters.value = (data?.characters?.results || []).filter(
    (c): c is NonNullable<typeof c> => c != null,
  );
  totalPages.value = data?.characters?.info?.pages || 1;
};

await fetchCharacters();

watch(currentPage, async () => {
  await fetchCharacters();
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

const emit = defineEmits<{
  (e: "open-dialog-character", character: Character): void;
}>();

const openDialog = (character: Character) => {
  emit("open-dialog-character", character);
};
</script>
<style scoped lang="scss">
@use "~/styles/typography";
.character {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
  padding: 16px;

  @media (max-width: 600px) {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  }
}

.character-title {
  @extend %text-base;
  font-size: 1.6rem;
  font-weight: bold;
  color: var(--color-primary);
}

.character-subtitle {
  @extend %text-base;
  font-size: 1.4rem;
  color: var(--color-secondary);
}

.character-button {
  @extend %text-base;
  font-size: 1.4rem;
  color: var(--color-default);
  font-weight: bold;
  background-color: var(--bg-button);
}

.character-pagination {
  padding-bottom: 16px;
  margin: 0 auto;
}

.character-image,
.character-skeleton {
  @media (max-width: 600px) {
    height: 200px !important;
  }
}

:deep(.v-skeleton-loader) {
  width: 100% !important;
  height: 100% !important;
}

:deep(.v-skeleton-loader__image) {
  width: 100% !important;
  height: 100% !important;
}
</style>
