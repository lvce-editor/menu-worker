import type { OpenMenu } from '../InternalMenuState/InternalMenuState.ts'
import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import { showSubMenu } from '../ShowSubMenu/ShowSubMenu.ts'

export const selectIndexSubMenu = async (menu: Readonly<OpenMenu>, item: MenuEntry, index: number): Promise<void> => {
  await showSubMenu(menu.level, index)
}
