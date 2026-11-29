<script setup lang="ts">
defineProps<{
  disabled: boolean;
  isNewPuzzleLoading: boolean;
  isSubmitLoading: boolean;
}>();

defineEmits<{
  (e: 'newPuzzle'): void;
  (e: 'submit'): void;
}>();
</script>

<template>
  <div class="flex flex-row gap-2">
    <UButton
      :disabled
      :loading="isNewPuzzleLoading"
      @click="$emit('newPuzzle')"
    >
      New Puzzle
    </UButton>
    <UButton
      :disabled
      :loading="isSubmitLoading"
      @click="$emit('submit')"
    >
      Submit
    </UButton>
  </div>
</template>
