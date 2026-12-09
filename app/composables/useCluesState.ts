export function useCluesState() {
  const rowCluesState = ref<string[][]>([]);
  const columnCluesState = ref<string[][]>([]);

  function onClueClicked(direction: 'row' | 'column', groupIndex: number, index: number) {
    if (direction === 'row') {
      if (!rowCluesState.value[groupIndex]) {
        rowCluesState.value[groupIndex] = [];
      }
      const prevState = rowCluesState.value[groupIndex][index];
      rowCluesState.value[groupIndex][index] = !prevState || prevState === 'unmarked' ? 'marked' : 'unmarked';
    } else {
      if (!columnCluesState.value[groupIndex]) {
        columnCluesState.value[groupIndex] = [];
      }
      const prevState = columnCluesState.value[groupIndex][index];
      columnCluesState.value[groupIndex][index] = !prevState || prevState === 'unmarked' ? 'marked' : 'unmarked';
    }
  }

  function clearCluesState() {
    rowCluesState.value = [];
    columnCluesState.value = [];
  }

  return {
    rowCluesState,
    columnCluesState,
    onClueClicked,
    clearCluesState,
  };
}
