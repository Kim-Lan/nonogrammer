export const heightKey = Symbol('height') as InjectionKey<number>;
export const widthKey = Symbol('width') as InjectionKey<number>;
export const cellSizeKey = Symbol('cellSize') as InjectionKey<ComputedRef<string>>;
export const thickRowsKey = Symbol('thickRows') as InjectionKey<ComputedRef<Set<number>>>;
export const thickColumnsKey = Symbol('thickColumns') as InjectionKey<ComputedRef<Set<number>>>;
export const rowCluesStateKey = Symbol('rowCluesState') as InjectionKey<Ref<string[][]>>;
export const columnCluesStateKey = Symbol('columnCluesState') as InjectionKey<Ref<string[][]>>;
export const onClueClickedKey = Symbol('onClueClickedKey') as InjectionKey<(direction: 'row' | 'column', groupIndex: number, index: number) => void>;

export const isNewPuzzleLoadingKey = Symbol('isNewPuzzleLoading') as InjectionKey<Ref<boolean>>;
export const isSubmitLoadingKey = Symbol('isSubmitLoading') as InjectionKey<Ref<boolean>>;
