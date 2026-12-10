<script lang="ts" setup>
const props = defineProps<{
  direction: 'row' | 'column';
  groupIndex: number;
  groupClues: number[];
}>();

let cluesState;
if (props.direction === 'row') {
  cluesState = inject<Ref<string[][]>>(rowCluesStateKey);
} else {
  cluesState = inject<Ref<string[][]>>(columnCluesStateKey);
}

const onClueClicked = inject<(direction: 'row' | 'column', groupIndex: number, index: number) => void>(onClueClickedKey, () => {});
</script>

<template>
  <div>
    <ClueItem
      v-for="(clue, index) in props.groupClues"
      :key="`clue_${direction}_${groupIndex}_${index}`"
      class="clue-item"
      :class="cluesState[groupIndex] && cluesState[groupIndex]![index] === 'marked' ? 'text-secondary-500 hover:text-secondary-600' : 'text-neutral hover:text-neutral-500'"
      @click="() => onClueClicked(direction, groupIndex, index)"
    >
      {{ clue }}
    </ClueItem>
  </div>
</template>
