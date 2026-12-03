import type { MenuState } from '../MenuState/MenuState.ts'

export const loadContent = async (state: MenuState, titleBarEntries: readonly unknown[]): Promise<MenuState> => {
  return {
    ...state,
  }
}
