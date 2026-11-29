<script setup lang="ts">
defineProps<{
  disabled: boolean;
}>();

defineEmits<{
  (e: 'newPuzzle'): void;
  (e: 'submit'): void;
}>();

const isNewPuzzleLoading = inject<boolean>('isNewPuzzleLoading', false);
const isSubmitLoading = inject<boolean>('isSubmitLoading', false);
</script>

<template>
  <div class="flex flex-row gap-2">
    <UButton
      :disabled="disabled || isSubmitLoading"
      :loading="isNewPuzzleLoading"
      @click="$emit('newPuzzle')"
    >
      New Puzzle
    </UButton>
    <UButton
      :disabled="disabled || isNewPuzzleLoading"
      :loading="isSubmitLoading"
      @click="$emit('submit')"
    >
      Submit
    </UButton>
  </div>
</template>
