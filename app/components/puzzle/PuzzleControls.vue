<script setup lang="ts">
defineProps<{
  disabled: boolean;
  solved: boolean;
}>();

defineEmits<{
  (e: 'newPuzzle'): void;
  (e: 'submit'): void;
}>();

const isNewPuzzleLoading = inject<Ref<boolean>>(isNewPuzzleLoadingKey, ref(false));
const isSubmitLoading = inject<Ref<boolean>>(isSubmitLoadingKey, ref(false));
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
      :disabled="disabled || solved || isNewPuzzleLoading"
      :loading="isSubmitLoading"
      @click="$emit('submit')"
    >
      Submit
    </UButton>
  </div>
</template>
