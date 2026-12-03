import type { MenuViewport } from '../GetMenuBounds/GetMenuBounds.ts'
import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
/* eslint-disable @typescript-eslint/prefer-readonly-parameter-types */
// TODO lazyload menuEntries and use Command.execute (maybe)

// TODO difference between focusing with mouse or keyboard
// with mouse -> open submenu
// with keyboard -> don't open submenu, only focus

// TODO this code seems a bit too complicated, maybe it can be simplified

export interface OpenMenu {
  readonly args?: readonly unknown[]
  readonly enterX?: number
  readonly enterY?: number
  readonly expanded?: boolean
  focusedIndex: number
  readonly id?: string | number
  readonly items: readonly MenuEntry[]
  readonly level: number
  readonly openSubMenuToLeft?: boolean
  readonly parentIndex?: number
  readonly uid?: number
  readonly viewport?: MenuViewport
  readonly width?: number
  readonly x: number
  readonly y: number
}

interface State {
  enterTimeout: number
  latestTimeStamp: number
  menus: OpenMenu[]
}
const state: State = {
  enterTimeout: -1,
  latestTimeStamp: 0,
  menus: [],
}

export const addMenuInternal = (menu: OpenMenu): OpenMenu => {
  if (state.menus.length > 5) {
    throw new Error('too many menus')
  }
  state.menus.push(menu)
  return menu
}

export const getCount = (): number => {
  return state.menus.length
}

export const reset = (): void => {
  state.menus = []
}

export const get = (index: number): OpenMenu => {
  return state.menus[index]
}

export const set = (menus: OpenMenu[]): void => {
  state.menus = menus
}

export const getAll = (): OpenMenu[] => {
  return state.menus
}

export const setTimestamp = (timestamp: number): void => {
  state.latestTimeStamp = timestamp
}

export const getLatestTimestamp = (): number => {
  return state.latestTimeStamp
}
