<script setup lang="ts">
import type { FetchError } from 'ofetch';
import { useStorage } from '@vueuse/core';

const route = useRoute();
const slug: string = route.params.slug;

const puzzle = ref<Nullable<PublicPuzzle>>(null);
const puzzleConfig = useStorage('nonogrammer-puzzle-configuration', {
  height: 5,
  width: 5,
  difficulty: 'normal',
});

const errorMessage = ref<string>('');
const isNewPuzzleLoading = ref<boolean>(false);

onMounted(async () => await getPuzzle());

async function getPuzzle() {
  errorMessage.value = '';
  try {
    const response = await $fetch(`/api/puzzles/${slug}`, {
      method: 'GET',
    });
    puzzle.value = response;
  } catch (error: unknown) {
    puzzle.value = null;
    errorMessage.value = getFetchErrorMessage(error as FetchError);
  }
}

function navigateToPuzzleConfiguration() {
  let difficulty, height, width;

  if (puzzle.value) {
    difficulty = puzzle.value.difficulty;
    height = puzzle.value.height;
    width = puzzle.value.width;
  } else {
    difficulty = puzzleConfig.value.difficulty;
    height = puzzleConfig.value.height;
    width = puzzleConfig.value.width;
  }

  const id: Ref<string | null> = useStorage(`nonogrammer-puzzle-id-${difficulty}-${height}x${width}`, null);

  if (id.value === slug) {
    id.value = null;
  }

  navigateTo(`/puzzles/${difficulty}/${height}x${width}`);
}
</script>

<template>
  <PuzzlePage
    :puzzle="puzzle"
    :error-message="errorMessage"
    :is-new-puzzle-loading="isNewPuzzleLoading"
    @new-puzzle="navigateToPuzzleConfiguration"
  />
</template>
