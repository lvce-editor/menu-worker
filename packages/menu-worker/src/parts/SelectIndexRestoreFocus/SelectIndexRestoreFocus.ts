import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import * as ExecuteMenuItemCommand from '../ExecuteMenuItemCommand/ExecuteMenuItemCommand.ts'
import { hide } from '../Hide/Hide.ts'

export const selectIndexRestoreFocus = async (menu: unknown, item: Pick<MenuEntry, 'args' | 'command'>): Promise<void> => {
  await hide(/* restoreFocus */ true)
  await ExecuteMenuItemCommand.executeMenuItemCommand(item)
}
