<script setup lang="ts">
import type { FetchError } from 'ofetch';
import { useStorage } from '@vueuse/core';

const route = useRoute();
const height: number = Number(route.params.height);
const width: number = Number(route.params.width);
const difficulty: string = route.params.difficulty;

const puzzle = ref<Nullable<PublicPuzzle>>(null);
const puzzleId: Ref<string | null> = useStorage(`nonogrammer-puzzle-id-${difficulty}-${height}x${width}`, null);

const errorMessage = ref<string>('');

const isNewPuzzleLoading = ref<boolean>(false);
provide(Symbol('isNewPuzzleLoading') as InjectionKey<boolean>, isNewPuzzleLoading.value);

onMounted(async () => {
  if (puzzleId.value) {
    await getPuzzleById(puzzleId.value);
  } else {
    await getNewPuzzle();
  }
});

async function getPuzzleById(id: string) {
  errorMessage.value = '';
  try {
    const response = await $fetch(`/api/puzzles/${id}`, {
      method: 'GET',
    });
    setPuzzle(response);
  } catch (error: unknown) {
    setPuzzle(null);
    errorMessage.value = getFetchErrorMessage(error as FetchError);
  }
}

async function getNewPuzzle() {
  errorMessage.value = '';
  isNewPuzzleLoading.value = true;
  try {
    const response = await $fetch('/api/puzzles/system', {
      method: 'POST',
      query: {
        height,
        width,
        difficulty,
      },
    });
    setPuzzle(response);
  } catch (error: unknown) {
    setPuzzle(null);
    errorMessage.value = getFetchErrorMessage(error as FetchError);
  } finally {
    isNewPuzzleLoading.value = false;
  }
}

function setPuzzle(publicPuzzle: Nullable<PublicPuzzle>) {
  puzzle.value = publicPuzzle;
  puzzleId.value = puzzle.value ? puzzle.value.slug : null;
}
</script>

<template>
  <PuzzlePage
    :puzzle="puzzle"
    :error-message="errorMessage"
    @new-puzzle="getNewPuzzle"
  />
</template>
