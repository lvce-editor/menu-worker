import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import * as ElectronContextMenu from '../ElectronContextMenu/ElectronContextMenu.ts'

export const show = (x: number, y: number, id: MenuEntry['id'], ...args: readonly unknown[]): Promise<void> => {
  return ElectronContextMenu.openContextMenu(x, y, id, ...args)
}
