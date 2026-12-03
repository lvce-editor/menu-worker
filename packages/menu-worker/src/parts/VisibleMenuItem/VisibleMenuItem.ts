export interface VisibleMenuItem {
  readonly flags: number
  readonly isExpanded: boolean
  readonly isFocused: boolean
  readonly key: number | undefined
  readonly label: string
  readonly level: number
}
