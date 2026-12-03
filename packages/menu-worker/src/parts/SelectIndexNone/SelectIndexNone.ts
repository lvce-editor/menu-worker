import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import * as ExecuteMenuItemCommand from '../ExecuteMenuItemCommand/ExecuteMenuItemCommand.ts'
import { hide } from '../Hide/Hide.ts'

export const selectIndexNone = async (menu: unknown, item: Pick<MenuEntry, 'args' | 'command'>): Promise<void> => {
  await hide(/* restoreFocus */ false)
  await ExecuteMenuItemCommand.executeMenuItemCommand(item)
}
