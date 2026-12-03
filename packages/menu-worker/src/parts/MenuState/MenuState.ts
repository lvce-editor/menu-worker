import type { OpenMenu } from '../InternalMenuState/InternalMenuState.ts'
export interface MenuState {
  readonly focusedIndex: number
  readonly height: number
  readonly isMenuOpen: boolean
  readonly labelFontFamily: string
  readonly labelFontSize: number
  readonly labelFontWeight: number
  readonly labelLetterSpacing: number
  readonly labelPadding: number
  readonly menus: readonly Readonly<OpenMenu>[]
  readonly titleBarEntries: readonly unknown[]
  readonly titleBarHeight: number
  readonly uid: number
  readonly width: number
  readonly x: number
  readonly y: number
}
